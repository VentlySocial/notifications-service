import { SQSClient, ReceiveMessageCommand, DeleteMessageCommand } from "@aws-sdk/client-sqs";
import config from '../config/config';
import notificationsService from '../services/notificationsService';
import { notificationQueueService } from "../services/notificationQueueService";

const sqsClient = new SQSClient({ region: config.awsRegion });

async function processMessage(message: any) {
  console.log("PROCESSING NOTIFICATION QUEUE ENTRY", message)
  try {
    const body = JSON.parse(message.Body);
    await notificationQueueService.processNotification(body);
  } catch (error) {
    console.error('Error processing message:', error);
  }
}

async function deleteMessage(receiptHandle: string) {
  const deleteParams = {
    QueueUrl: config.sqs_arn,
    ReceiptHandle: receiptHandle,

  };

  try {
    await sqsClient.send(new DeleteMessageCommand(deleteParams));
    console.log('Message deleted successfully');
  } catch (error) {
    console.error('Error deleting message:', error);
  }
}

async function pollQueue() {
  const params = {
    QueueUrl: config.sqs_arn,
    MaxNumberOfMessages: 10,
    WaitTimeSeconds: 20,
  };

  try {
    const data = await sqsClient.send(new ReceiveMessageCommand(params));
    
    if (data.Messages) {
      for (const message of data.Messages) {
        await deleteMessage(message.ReceiptHandle!);
        await processMessage(message);
      }
    }
  } catch (error) {
    console.error('Error polling queue:', error);
  }

  // Continue polling
  setTimeout(pollQueue, 1000);
}

export function startNotificationQueueWorker() {
  console.log('Starting notification queue worker');
  pollQueue();
}



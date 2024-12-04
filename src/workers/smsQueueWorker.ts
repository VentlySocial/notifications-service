import { SQSClient, ReceiveMessageCommand, DeleteMessageCommand } from "@aws-sdk/client-sqs";
import config from '../config/config';
import notificationsService from '../services/notificationsService';
import { notificationQueueService } from "../services/notificationQueueService";
import { smsQueueService } from "../services/smsQueueService";

const sqsClient = new SQSClient({ region: config.awsRegion });

async function processMessage(message: any) {
  console.log("PROCESSING SMS QUEUE ENTRY", message)
  try {
    const body = JSON.parse(message.Body);
    await smsQueueService.processNotification(body);
  } catch (error) {
    console.error('Error processing message:', error);
  }
}

async function deleteMessage(receiptHandle: string) {

  const deleteParams = {
    QueueUrl: config.sms_sqs_arn,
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
    QueueUrl: config.sms_sqs_arn,
    MaxNumberOfMessages: 10,
    WaitTimeSeconds: 20,
  };

  try {
    const data = await sqsClient.send(new ReceiveMessageCommand(params));
    
    if (data.Messages) {
      for (const message of data.Messages) {
        console.log("PROCESSING SMS QUEUE MESSAGE", message)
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

export function startSMSQueueWorker() {
  console.log('Starting sms queue worker');
  pollQueue();
}


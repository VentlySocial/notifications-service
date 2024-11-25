import express from 'express';
import dotenv from 'dotenv';
import smsRoutes from './routes/internal/smsRoutes';
import bodyParser from 'body-parser';
import pushNotificationRegistrationRoutes from './routes/pushNotificationRegistrationRoutes';
import notificationsRoutes from './routes/notificationRoutes';
import internalNotificationsRoutes from './routes/internal/notificationsRoutes';
import { startNotificationQueueWorker } from './workers/notificationQueueWorker';
import smsConsentRoutes from './routes/smsConsentRoutes';
import { startSMSQueueWorker } from './workers/smsQueueWorker';

const app = express();
app.use(bodyParser.json());

const port = 3005;

dotenv.config();

app.use(express.json());

app.use(smsRoutes);
app.use(pushNotificationRegistrationRoutes);
app.use(notificationsRoutes);
app.use(internalNotificationsRoutes);
app.use(smsConsentRoutes);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
  startNotificationQueueWorker();
  startSMSQueueWorker()
});
import express from 'express';
import dotenv from 'dotenv';
import smsRoutes from './routes/smsRoutes';
import bodyParser from 'body-parser';

const app = express();
app.use(bodyParser.json());

const port = 3005;

dotenv.config();

app.use(express.json());

app.use(smsRoutes);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
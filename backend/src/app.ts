import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app: Application = express();

// Middlewares
app.use(cors());
app.use(express.json());
// const message : string = "Hello TS";
// console.log(message);
// Health Check Route
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'Server is running', timestamp: new Date() });
});

import jobRoutes from './routes/jobRoutes';
 
// ...
app.use('/api/jobs', jobRoutes);
 

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server is flying on port ${PORT} http://localhost:${PORT}/api/jobs/`);
});
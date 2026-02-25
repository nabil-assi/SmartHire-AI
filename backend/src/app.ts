import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import jwt from 'jsonwebtoken';
import { authMiddleware, AuthRequest, JWTPayload } from "./middlewares/authMiddleware";

const app: Application = express();

// Middlewares
// ...
app.use(cors({

  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  credentials: true,
}));

 
app.use(express.json());
app.use(cookieParser());



// Health Check Route
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'Server is running', timestamp: new Date() });
});


import jobRoutes from './routes/jobRoutes';
import authRoutes from './routes/authRoutes';
import userRoutes from './routes/userRoutes';
import applicationRoutes from './routes/applicationRoutes';
import dashboardRoutes from './routes/dashboardRoutes';

// ...
app.use('/api/dashboard',  dashboardRoutes);//auth
app.use('/api/applications',  applicationRoutes);//auth
app.use('/api/jobs',  jobRoutes);//auth
app.use('/api/users',  userRoutes); //auth
app.use('/api/auth', authRoutes);


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server is flying on port ${PORT} http://localhost:${PORT}/api/jobs/`);
});
import { Request, Response } from 'express';
import asyncHandler from '../middlewares/asyncHandler';
import dotenv from "dotenv";
dotenv.config();
import prisma from '../config/db';

export const getDashboardData = asyncHandler(async (req: Request, res: Response) => {
    const totalActiveJobs = await prisma.job.count();
    const jobs = await prisma.job.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        select: {
            title: true,
            applications: {
                select: {
                    id: true
                }
            }
        }
    });
    const newApplicationsLastWeek = await prisma.application.count({
        where: {
            createdAt: {
                gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) // آخر 7 أيام
            }
        }
    });
    const shortlisted = await prisma.application.count({
        where: {
            status: 'shortlisted'
        }
    });
    const pending = await prisma.application.count({
        where: {
            status: 'pending'
        }
    });

    res.status(200).json({
        success: true,
        data: {
            totalActiveJobs,
            newApplicationsLastWeek,
            shortlisted,
            pending,
            jobs,
        }
    });
});
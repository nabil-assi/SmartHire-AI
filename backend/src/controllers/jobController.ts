import { Request, Response } from 'express';
import asyncHandler from '../middlewares/asyncHandler';
import dotenv from "dotenv";
dotenv.config();
import prisma from '../config/db';


export const addJob = asyncHandler(async (req: Request, res: Response) => {
    const { title, description, requirements, skills, location, department, type, experienceLevel } = req.body;

    if (!title || !description) {
        return res.status(400).json({ success: false, message: "Title and Description are required" });
    }

    const job = await prisma.job.create({
        data: {
            title,
            description,
            requirements: requirements || "",
            // تحويل المصفوفة إلى نص مفصول بفاصلة ليتناسب مع DB
            skills: Array.isArray(skills) ? skills.join(", ") : (skills || ""),
            location: location || "",
            department: department || "",
            type: type || "",
            experience: experienceLevel || ""
        }
    });

    res.status(201).json({
        success: true,
        message: "Job created successfully",
        data: job
    });
});

export const getJobById = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const job = await prisma.job.findUnique({
        where: { id: Array.isArray(id) ? id[0] : id }
    });

    if (!job) {
        return res.status(404).json({
            success: false,
            message: "Job not found"
        });
    }

    res.status(200).json({
        success: true,
        data: job
    });
});
export const getJobs = asyncHandler(async (req: Request, res: Response) => {
    const jobs = await prisma.job.findMany({
        orderBy: { createdAt: 'desc' }
    });

    res.status(200).json({
        success: true,
        data: jobs
    });
});

export const changeJobStatus = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const jobExists = await prisma.job.findUnique({
        where: { id: String(id) }
    });
    if (!jobExists) {
        return res.status(404).json({
            success: false,
            message: "Job not found"
        });
    }

    const newStatus = jobExists.status === "active" ? "closed" : "active";
    const updatedJob = await prisma.job.update({
        where: { id: String(id) },
        data: { status: newStatus }
    })


    res.status(200).json({
        success: true,
        message: "Job status updated successfully",
        data: updatedJob
    })
});

export const deleteJob = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const jobExists = await prisma.job.findUnique({
        where: { id: String(id) }
    });
    if (!jobExists) {
        return res.status(404).json({
            success: false,
            message: "Job not found"
        });
    }

    await prisma.job.delete({
        where: { id: String(id) }
    })


    res.status(200).json({
        success: true,
        message: "Job deleted successfully",
    })
});
export const getApplicationsForJob = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const applications = await prisma.application.findMany({
        where: { jobId: String(id) },
        select: {
            id: true,
            score: true,
            analysis: true,
            createdAt: true,
            applicant: {
                select: {
                    id: true,
                    fullName: true,
                    email: true,
                    phone: true,
                }
            },
            job: {
                select: {
                    id: true,
                    title: true,
                }
            }

        }
    })
    if (!applications || applications.length === 0) {
        return res.status(404).json({
            success: false,
            message: "No applications found for this job"
        });
    }
    res.status(200).json({
        success: true,
        data: applications
    })

});
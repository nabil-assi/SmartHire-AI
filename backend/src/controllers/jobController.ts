import { Request, Response } from 'express';
import asyncHandler from '../middlewares/asyncHandler';
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();  

// إضافة وظيفة جديدة فعلياً في قاعدة البيانات

// {
//   "title": "Senior Node.js Developer",
//   "description": "We are looking for a backend expert to join our team and build scalable microservices.",
//   "requirements": "Minimum 5 years of experience in backend development.",
//   "skills": "Node.js, TypeScript, Prisma, MySQL, Docker, Redis",
//   "location": "Remote / Dubai",
//   "department": "Engineering",
//   "type": "Full-time",
//   "experience": "3+ years"
// }
export const addJob = asyncHandler(async (req: Request, res: Response) => {
    const { title, description, requirements, skills, location, department, type, experience } = req.body;
    if (!title || !description) {
        return res.status(400).json({ success: false, message: "Title and Description are required" });
    }
    const job = await prisma.job.create({
        data: {
            title,
            description,
            requirements: requirements || "",
            skills: skills || "",
            location: location || "",
            department: department || "",
            type: type || "",
            experience: experience || ""
        }
    });

    res.status(201).json({
        success: true,
        message: "Job created successfully",
        data: job
    });
})


// جلب جميع الوظائف من القاعدة
export const getJobs = asyncHandler(async (req: Request, res: Response) => {
    const jobs = await prisma.job.findMany({
        orderBy: { createdAt: 'desc' } // ترتيب من الأحدث للأقدم
    });

    res.status(200).json({
        success: true,
        data: jobs
    });
});
 
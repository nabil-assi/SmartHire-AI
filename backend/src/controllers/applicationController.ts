import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

import { extractTextFromPDF } from '../services/pdfService';
import { analyzeResume } from '../services/aiService';
import asyncHandler from '../middlewares/asyncHandler';

const prisma = new PrismaClient();

export const applyToJob = asyncHandler(async (req: Request, res: Response) => {
    const jobId = req.params.jobId as string;
    const { candidateName } = req.body;

    const file = req.file;

    if (!file) throw new Error("Please upload a resume (PDF).");
    if (!candidateName) throw new Error("Candidate name is required.");

    const job = await prisma.job.findUnique({ where: { id: jobId } });
    if (!job) throw new Error("Job not found!");

    //  const resumeText = "Sample resume text for testing purposes.";

    const resumeText = await extractTextFromPDF(file.path);
    // تأكد من أن aiResult يحتوي على البيانات المطلوبة
    const aiResult = await analyzeResume(resumeText, job.description);

    const application = await prisma.application.create({
        data: {
            candidateName,
            resumeText,
            jobId,
            score: aiResult.score || 0, // القيمة المستخرجة من AI
            analysis: aiResult // الكائن الكامل (strengths, weaknesses, recommendation)
        }
    });

    res.status(201).json({
        success: true,
        data: application
    });
});
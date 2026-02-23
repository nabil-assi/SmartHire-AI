import e, { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { extractTextFromPDF } from '../services/pdfService';
import { analyzeResume } from '../services/aiService';
import asyncHandler from '../middlewares/asyncHandler';
import prisma from '../lib/prisma';

export const applyToJob = asyncHandler(async (req: Request, res: Response) => {
    const { jobId } = req.params;
    const file = req.file;

    if (!req.cookies.user) {
        res.status(401);
        throw new Error("Unauthorized, please log in first.");
    }

    let userId: string;

    try {
        const userData = JSON.parse(req.cookies.user);
        userId = userData.id;
        if (!userId) throw new Error();
    } catch (err) {
        res.status(400);
        throw new Error("Invalid Cookie Session.");
    }

    if (!file) {
        res.status(400);
        throw new Error("Please upload your resume (PDF).");
    }

    const job = await prisma.job.findUnique({ where: { id: String(jobId) } });
    if (!job) {
        res.status(404);
        throw new Error("Job not found.");
    }

    const resumeText = await extractTextFromPDF(file.path);
    const aiResult = await analyzeResume(resumeText, job.description);

    try {
        const application = await prisma.application.create({
            data: {
                resumeText,
                score: aiResult.score || 0,
                analysis: aiResult as any,
                job: {
                    connect: { id: String(jobId) }
                },
                applicant: {
                    connect: { id: userId }
                }
            }
        });

        res.status(201).json({
            success: true,
            message: "Application submitted successfully.",
            data: application
        });

    } catch (error: any) {
        if (error.code === 'P2002') {
            res.status(400);
            throw new Error("You have already applied for this position.");
        }
        throw error;
    }
});
export const getCandidateApplications = asyncHandler(async (req: Request, res: Response) => {
    if (!req.cookies.user) {
        res.status(401);
        throw new Error("Unauthorized, please log in first.");
    }

    let userId: string;
    try {
        const userData = JSON.parse(req.cookies.user);
        userId = userData.id;
    } catch (err) {
        res.status(400);
        throw new Error("Invalid Cookie Session.");
    }

    const applications = await prisma.application.findMany({
        where: { applicantId: userId },
        include: {
            job: true
        },
        orderBy: { createdAt: 'desc' },
    });

    const formattedApplications = applications.map(app => {
        return {
            id: app.id,
            jobTitle: app.job?.title || "Unknown Position",
            company: "HireAI Corp",
            department: "Engineering",
            appliedDate: app.createdAt.toISOString().split('T')[0],
            status: app.status || "pending",
            statusMessage: getStatusMessage(app.status || "pending"),
        };
    });

    res.status(200).json({
        success: true,
        data: formattedApplications,
        count: formattedApplications.length,
    });
});
export const getApplicationsForJob = asyncHandler(async (req: Request, res: Response) => {
    const applications = await prisma.application.findMany({
        // استخدام include يضمن جلب بيانات المستخدم (المتقدم) والوظيفة
        include: {
            applicant: true,
            job: true,
        },
    });

    // تحويل البيانات الخام لشكل الـ Interface الذي يريده الفرونت إند
    const dataForFrontend = applications.map((app) => {
        const analysis = (app.analysis as any) || {};
        
        return {
            id: app.id,
            // تأمين الاسم: نأخذ fullName من User ونحوله لـ name
            name: app.applicant?.fullName || "Anonymous", 
            email: app.applicant?.email || "N/A",
            phone: app.applicant?.phone || "N/A",
            job: app.job?.title || "Unknown",
            jobId: app.jobId,
            matchScore: app.score || 0,
            status: app.status || "pending",
            appliedDate: app.createdAt.toISOString().split('T')[0],
            // تحويل strengths من الـ JSON إلى مصفوفة skills
            skills: analysis.strengths || [], 
            experience: analysis.experience || [],
            education: analysis.education || [],
            aiSummary: analysis.recommendation || "",
        };
    });

    res.status(200).json({
        success: true,
        data: dataForFrontend, // إرسال المصفوفة الجديدة المنسقة
    });
});
export const getAllApplication = asyncHandler(async (req: Request, res: Response) => {
    const applications = await prisma.application.findMany();
    res.status(200).json({
        success: true,
        data: applications,

    });
})

// تأكد أن هذه الدالة خارج الـ Controller أو معرفة قبله
function getAllApplications(applications: any[]) {
    return applications.map((app) => {
        const analysisData = app.analysis || {};

        return {
            id: app.id, // سيعمل الآن لأننا أضفناه في الـ select
            name: app.applicant?.fullName || "Unknown Applicant", // تأمين الاسم
            email: app.applicant?.email || "N/A",
            phone: app.applicant?.phone || "N/A",
            job: app.job?.title || "Unknown Position",
            jobId: app.job?.id || "N/A", // التصحيح هنا
            matchScore: app.score || 0,
            status: app.status || "pending",
            appliedDate: app.createdAt ? new Date(app.createdAt).toISOString().split('T')[0] : "",
            lastUpdated: new Date().toISOString().split('T')[0], // قيمة افتراضية
            skills: analysisData.strengths || [],
            experience: analysisData.experience || [],
            education: analysisData.education || [],
            aiSummary: analysisData.recommendation || "",
            notes: ""
        };
    });
}
function getStatusMessage(status: string): string {
    const messages: Record<string, string> = {
        shortlisted: "Your profile has been shortlisted! Expect a call soon.",
        reviewed: "Your application is being reviewed by our team.",
        pending: "Your application has been received and is in queue.",
        rejected: "We appreciate your interest but have decided to move forward with other candidates.",
    };
    return messages[status] || messages.pending;
}
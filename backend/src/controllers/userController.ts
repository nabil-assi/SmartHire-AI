import { Request, Response } from 'express';
import asyncHandler from '../middlewares/asyncHandler';
import dotenv from "dotenv";
dotenv.config();
import prisma from '../config/db';


export const getUserById = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const user = await prisma.user.findFirst({
        where: { id: String(id) },
        select: {
            id: true,
            email: true,
            fullName: true,
            phone: true,
            role: true,
        }
    });

    if (!user) {
        return res.status(404).json({
            success: false,
            message: "User not found"
        });
    }
    res.status(200).json({
        success: true,
        data: user
    });
});
export const getUsers = asyncHandler(async (req: Request, res: Response) => {
    const users = await prisma.user.findMany({
        orderBy: { createdAt: 'desc' }
    });

    res.status(200).json({
        success: true,
        data: users
    });
});

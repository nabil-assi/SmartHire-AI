import { Request, Response } from "express";
import asyncHandler from "../middlewares/asyncHandler";
import { hashPassword } from '../utils/hashPassword';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import prisma from '../config/db';
import { authMiddleware, AuthRequest, JWTPayload } from "../middlewares/authMiddleware";
import dotenv from "dotenv";
dotenv.config();
 
export const registerUser = asyncHandler(async (req: Request, res: Response) => {
    const { fullName, email, password, confirmPassword, role, termsAccepted } = req.body;

    if (!fullName || !email || !password || !confirmPassword || !role || termsAccepted !== true) {
        return res.status(400).json({ success: false, message: "بيانات ناقصة أو لم توافق على الشروط" });
    }

    const emailValidation = await prisma.user.findUnique({
        where: { email }
    });

    if (emailValidation) {
        return res.status(400).json({ success: false, message: "الإيميل مستخدم مسبقاً" });
    }

    if (password !== confirmPassword) {
        return res.status(400).json({ success: false, message: "كلمات السر غير متطابقة" });
    }

    const hashedPasswordValue = await hashPassword(password);

    const user = await prisma.user.create({
        data: {
            email,
            password: hashedPasswordValue,
            fullName,
            role,
        }
    });

    res.status(201).json({
        success: true,
        message: "تم التسجيل بنجاح",
        data: {
            id: user.id,
            email: user.email,
            fullName: user.fullName
        }
    });
});
export const loginUser = asyncHandler(async (req: Request, res: Response) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: "Email and password are required",
        });
    }

    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is not defined");
    }

    const user = await prisma.user.findUnique({
        where: { email },
    });

    if (!user) {
        return res.status(401).json({
            success: false,
            message: "Invalid credentials",
        });
    }

    if (!user.password) {
        return res.status(400).json({
            success: false,
            message: "This account uses social login. Please log in with Google.",
        });
    }

    const isMatched = await bcrypt.compare(password, user.password);

    if (!isMatched) {
        return res.status(401).json({
            success: false,
            message: "Invalid credentials",
        });
    }

    const payload: JWTPayload = { id: user.id };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: "1h",
    });



    res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 1000,
        path: "/",
    });
    const userData = {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        role: user.role,
        createdAt: user.createdAt,
        token: token,
    };
    res.cookie("user", JSON.stringify(userData), {
        httpOnly: false,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 1000,
        path: "/",
    });

    return res.status(200).json({
        success: true,
        data: userData,
    });
});

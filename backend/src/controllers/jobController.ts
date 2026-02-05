import { Request, Response } from 'express';

// التصدير يتم بوضع كلمة export قبل const مباشرة
export const addJob = async (req: Request, res: Response) => {
    try {
        // هنا سنضيف كود الـ Model لاحقاً
        res.status(201).json({ message: "تمت إضافة الوظيفة بنجاح" });
    } catch (error) {
        res.status(500).json({ error: "Internal Server Error" });
    }
};

export const constrenderJob = async (req: Request, res: Response) => {
    try {
        res.status(200).json({ message: "عرض الوظائف" });
    } catch (error) {
        res.status(500).json({ error: "Internal Server Error" });
    }
};
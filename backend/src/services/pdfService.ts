import fs from 'fs';
const pdf = require('pdf-parse'); // استخدام require يحل مشكلة الـ Call Signature

export const extractTextFromPDF = async (filePath: string): Promise<string> => {
    try {
        const dataBuffer = fs.readFileSync(filePath);
        const data = await pdf(dataBuffer);
        return data.text;
    } catch (error) {
        console.error("Error parsing PDF:", error);
        throw new Error("Failed to extract text from PDF");
    }
}

import fs from 'fs';
const pdf = require('pdf-parse');

export const extractTextFromPDF = async (filePath: string): Promise<string> => {
    try {
        const dataBuffer = fs.readFileSync(filePath);

        // الحل الجذري: نتحقق هل pdf دالة أم كائن يحتوي على دالة؟
        let data;
        if (typeof pdf === 'function') {
            data = await pdf(dataBuffer);
        } else if (pdf.default && typeof pdf.default === 'function') {
            data = await pdf.default(dataBuffer);
        } else {
            // في بعض النسخ الغبية تكون الدالة داخل خاصية بنفس الاسم
            data = await pdf(dataBuffer);
        }

        return data.text;
    } catch (error: any) {
        console.error("PDF Error Details:", error);
        throw new Error(`Failed to extract text from PDF: ${error.message}`);
    }
};
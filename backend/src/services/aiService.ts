import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export const analyzeResume = async (resumeText: string, jobDescription: string) => {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const prompt = `
        You are an expert HR recruiter. Analyze the following resume against the job description.
        Return ONLY a valid JSON object with this structure:
        {
            "score": number (0-100),
            "strengths": ["string"],
            "weaknesses": ["string"],
            "recommendation": "string"
        }
        
        Job Description: ${jobDescription}
        Resume Text: ${resumeText}
        `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        
        // تنظيف النص من أي علامات Markdown قد يضيفها جيمناي (مثل ```json)
        const cleanText = text.replace(/```json|```/g, "").trim();
        
        return JSON.parse(cleanText);
    } catch (error: any) {
        console.error("Gemini AI Error:", error.message);
        // لا ترجع "Failed to analyze"، بل ارجع كائن فارغ محترم أو ارمِ الخطأ للكنترولر
        return {
            score: 0,
            strengths: [],
            weaknesses: ["AI Communication Error"],
            recommendation: "Check API Key and connectivity."
        };
    }
};
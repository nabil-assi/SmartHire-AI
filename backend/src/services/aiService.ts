import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export const analyzeResume = async (resumeText: string, jobDescription: string) => {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const prompt = `
        You are an advanced ATS (Applicant Tracking System). 
        Task: Compare the Candidate's Resume against the Job Description.
        
        Job Description: "${jobDescription}"
        Candidate Resume: "${resumeText}"

        Return ONLY a JSON object with this EXACT structure:
        {
          "score": (number 0-100),
          "analysis": {
            "strengths": ["string", "string"],
            "weaknesses": ["string", "string"],
            "recommendation": "string"
          }
        }
        `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        let text = response.text();

        // تنظيف الرد من أي علامات markdown قد يضيفها الـ AI
        text = text.replace(/```json|```/g, "").trim();

        return JSON.parse(text);
    } catch (error) {
        console.error("AI Analysis Error:", error);
        // رد احتياطي في حال فشل الذكاء الاصطناعي لضمان عدم توقف النظام
        return {
            score: 0,
            analysis: {
                strengths: [],
                weaknesses: ["Failed to analyze"],
                recommendation: "System error during AI processing."
            }
        };
    }
};
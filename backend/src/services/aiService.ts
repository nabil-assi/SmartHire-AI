import Groq from "groq-sdk";

// تأكد أن المفتاح موجود في الـ .env باسم GROQ_API_KEY
const groq = new Groq({ 
    apiKey: process.env.GROQ_API_KEY || "" 
});

export const analyzeResume = async (resumeText: string, jobDescription: string) => {
    try {
        if (!process.env.GROQ_API_KEY) {
            throw new Error("GROQ_API_KEY is missing from environment variables.");
        }

        const chatCompletion = await groq.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: `You are an elite Technical Recruiter. Your task is to analyze a resume against a job description with extreme precision.
                    You must return ONLY a JSON object. No preamble, no conversational text.
                    
                    Required JSON Structure:
                    {
                      "score": number, // (0-100)
                      "strengths": string[], // Top 3-5 technical strengths
                      "weaknesses": string[], // Critical gaps compared to JD
                      "recommendation": string // One clear action for the candidate
                    }`
                },
                {
                    role: "user",
                    content: `JOB DESCRIPTION:
                    ${jobDescription}

                    RESUME TEXT:
                    ${resumeText}`
                }
            ],
            // استخدام أحدث موديل متاح في 2026
            model: "llama-3.3-70b-versatile", 
            temperature: 0.3, // للحصول على نتائج دقيقة وغير عشوائية
            response_format: { type: "json_object" } 
        });

        const content = chatCompletion.choices[0]?.message?.content;

        if (!content) {
            throw new Error("AI returned an empty response.");
        }

        return JSON.parse(content);

    } catch (error: any) {
        // طباعة الخطأ في الكونسول لتسهيل الـ Debugging
        console.error("--- AI SERVICE ERROR ---");
        console.error("Message:", error.message);
        
        return { 
            score: 0, 
            strengths: [], 
            weaknesses: [error.message || "Unknown AI Error"], 
            recommendation: "Check your Groq API quota and model name." 
        };
    }
};
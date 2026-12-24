import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });
const primaryModel = "gemini-3-flash-preview";

export async function analyzeResume(resumeText: string, jobDescription?: string) {
  const hasJobDescription = !!jobDescription;
  const systemPrompt = hasJobDescription
    ? "You are an ATS (Applicant Tracking System) and professional recruiter. Compare the resume to the Job Description. Be critical but constructive. Identify exact missing keywords and calculate a realistic match score. You MUST return a complete JSON object matching the requested schema exactly."
    : "You are a professional technical recruiter and career coach. provide objective, helpful analysis in a structured JSON format. You MUST return a complete JSON object matching the requested schema exactly.";

  const prompt = `
    ${systemPrompt}
    
    Resume Text:
    ${resumeText}
    
    Job Description:
    ${jobDescription || "N/A"}
    
    Return a JSON object with this exact shape:
    {
      "summary": "String",
      "matchScore": number,
      "breakdown": { "skills": number, "formatting": number, "experience": number },
      "strengths": ["string"],
      "weaknesses": ["string"],
      "jobTitles": ["string"],
      "recommendedCourses": [ { "title": "string", "platform": "string", "reason": "string" } ],
      "missingKeywords": ["string"],
      "optimizationTips": ["string"],
      "projectIdeas": [ { "title": "string", "description": "string" } ],
      "marketFit": {
        "jobDemand": [ { "skill": "string", "demandLevel": number, "trend": "string" } ],
        "industryRelevance": [ { "industry": "string", "score": number } ],
        "careerPaths": [ { "title": "string", "alignment": number, "description": "string" } ],
        "skillGap": [ { "skill": "string", "required": number, "current": number } ]
      }
    }
  `;

  const response = await ai.models.generateContent({
    model: primaryModel,
    contents: prompt,
    config: {
      responseMimeType: "application/json"
    }
  });
  
  const text = response.text;
  if (!text) throw new Error("Empty response from AI");

  try {
    // Basic JSON extraction in case there's markdown wrap
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    const jsonStr = jsonMatch ? jsonMatch[0] : text;
    return JSON.parse(jsonStr);
  } catch (e) {
    console.error("Failed to parse AI response:", text);
    throw new Error("Invalid AI Response format");
  }
}


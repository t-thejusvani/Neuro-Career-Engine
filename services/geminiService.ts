import { GoogleGenAI, Type, Schema } from "@google/genai";
import { UserProfile, AnalysisResult } from "../types";

const apiKey = process.env.API_KEY;

if (!apiKey) {
  console.error("API_KEY is missing. The app will not function correctly.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || '' });

const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    psychologicalSummary: { type: Type.STRING, description: "A motivating, deep psychological summary of the user." },
    riasecCode: { type: Type.STRING, description: "The 3-letter Holland Code (e.g., RIA, ESC)." },
    bigFive: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "Trait name (e.g., Openness)" },
          score: { type: Type.NUMBER, description: "Score from 0 to 100" },
          description: { type: Type.STRING, description: "Short insight about this trait for the user." }
        }
      }
    },
    workEnvironmentAnalysis: { type: Type.STRING, description: "Analysis of preferred pace, structure, and culture." },
    recommendedCareers: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          matchPercentage: { type: Type.NUMBER, description: "0-100 match" },
          reason: { type: Type.STRING, description: "Why this fits personality and interests." },
          requiredSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
          salaryRange: { type: Type.STRING },
          growthOutlook: { type: Type.STRING },
          roadmap: { type: Type.ARRAY, items: { type: Type.STRING }, description: "3-5 high level steps to get there." }
        }
      }
    },
    educationRecommendations: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          program: { type: Type.STRING },
          location: { type: Type.STRING },
          type: { type: Type.STRING },
          difficulty: { type: Type.STRING }
        }
      }
    },
    actionPlan: {
      type: Type.OBJECT,
      properties: {
        day30: { type: Type.ARRAY, items: { type: Type.STRING } },
        day60: { type: Type.ARRAY, items: { type: Type.STRING } },
        day90: { type: Type.ARRAY, items: { type: Type.STRING } }
      }
    }
  }
};

export const analyzeCareerPath = async (profile: UserProfile): Promise<AnalysisResult> => {
  const prompt = `
    You are Neuron Career Engine, an advanced psychometric career advisor.
    Analyze the following user profile deeply.
    
    USER PROFILE:
    Name: ${profile.name}
    Location: ${profile.location}
    Current Role: ${profile.currentRole}
    Education: ${profile.educationLevel}
    Bio/Self-Description: "${profile.bio}"
    Skills: ${profile.skills.join(', ')}
    Interests: ${profile.interests.join(', ')}
    Work Style Preference: ${profile.workStyle}
    Risk Tolerance: ${profile.riskTolerance}
    Leadership Preference: ${profile.leadershipPreference}

    TASK:
    1. Infer their Big Five personality traits and Holland Code (RIASEC) based on their bio, interests, and choices.
    2. Suggest 5-7 highly specific and personalized career paths.
    3. Recommend colleges or universities near "${profile.location}" (or top online options if local options are scarce or user prefers remote) that offer relevant programs.
    4. Create a 90-day action plan.
    
    Be inspiring, futuristic, and highly analytical.
  `;

  try {
    const result = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: responseSchema,
        systemInstruction: "You are an expert career counselor and industrial-organizational psychologist. Your goal is to provide life-changing career clarity."
      }
    });

    const text = result.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as AnalysisResult;
  } catch (error) {
    console.error("Gemini Analysis Failed:", error);
    throw error;
  }
};
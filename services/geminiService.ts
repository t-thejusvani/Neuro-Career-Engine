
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
    psychologicalSummary: { type: Type.STRING, description: "A deep, empathetic psychological profile of the user written by Neury, the AI companion." },
    riasecCode: { type: Type.STRING, description: "The 3-letter Holland Code (e.g., RIA, ESC)." },
    bigFive: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "Trait name (e.g., Openness)" },
          score: { type: Type.NUMBER, description: "Score from 0 to 100." },
          description: { type: Type.STRING, description: "Short insight about this trait." }
        }
      }
    },
    workEnvironmentAnalysis: { type: Type.STRING, description: "Analysis of optimal work culture, pace, and structure." },
    recommendedCareers: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          matchPercentage: { type: Type.NUMBER, description: "0-100 match" },
          reason: { type: Type.STRING, description: "Why this specifically fits their psychometrics." },
          requiredSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
          salaryRange: { type: Type.STRING, description: "Salary range in LOCALLY RELEVANT currency (e.g. INR Lakhs for India, USD for USA)." },
          growthOutlook: { type: Type.STRING },
          roadmap: { type: Type.ARRAY, items: { type: Type.STRING }, description: "3-5 high level steps." },
          topCompanies: { type: Type.ARRAY, items: { type: Type.STRING }, description: "3-5 Real companies known for hiring this role." } // NEW
        }
      }
    },
    educationRecommendations: {
      type: Type.ARRAY,
      description: "List of specific degrees, certifications, or bootcamps based on learning preference.",
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "University Name or Platform Name (e.g. Coursera, Stanford)" },
          program: { type: Type.STRING, description: "Specific Degree or Course Title" },
          location: { type: Type.STRING, description: "City/Country or 'Online'" },
          type: { type: Type.STRING, description: "Degree, Certification, Bootcamp, etc." },
          difficulty: { type: Type.STRING }
        }
      }
    },
    actionPlan: {
      type: Type.OBJECT,
      properties: {
        day30: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Immediate study/upskilling steps." },
        day60: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Project building or intermediate learning." },
        day90: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Portfolio/Job application strategy." }
      }
    }
  }
};

export const analyzeCareerPath = async (profile: UserProfile): Promise<AnalysisResult> => {
  const prompt = `
    You are Neury, a highly advanced, empathetic, and futuristic career companion AI. 
    Your goal is to deeply understand the user's psychology and guide them to a fulfilling life path.

    USER PROFILE DATA:
    
    [IDENTITY & STATUS]
    Name: ${profile.name}
    Location: ${profile.city}, ${profile.country} (IMPORTANT: Use this country for salary currency and college recommendations)
    Current Status: ${profile.currentEducation}
    Current Role: ${profile.currentRole || "N/A"}
    Goal: ${profile.careerGoal || "Not specified"}
    
    [LEARNING PREFERENCES]
    Preferred Learning Style: ${profile.learningPreference} (Strictly adhere to this. If they want "Self-Taught" or "Certifications", do NOT recommend 4-year degrees as the primary path).
    Target Locations: ${profile.studyLocations.join(', ')}
    
    [SKILLS & PASSIONS]
    Skills: ${profile.skills.join(', ')}
    Interests: ${profile.interests.join(', ')}
    Dream Project: ${profile.dreamProject}
    
    [DEEP PSYCHOMETRICS]
    - Binary Preferences: ${profile.psychometrics.binaryPreferences.join(' | ')}
    - Social Battery: ${profile.psychometrics.socialBattery}
    - Primary Motivation: ${profile.psychometrics.workMotivation}
    - Flow State Trigger: ${profile.psychometrics.flowState}
    - Leadership Style: ${profile.psychometrics.leadershipStyle}
    - Structure Pref: ${profile.psychometrics.structurePreference}
    - Feedback Pref: ${profile.psychometrics.feedbackPreference}
    - Novelty Pref: ${profile.psychometrics.noveltyPreference}
    - Preferred Work Style: ${profile.workStyle}

    TASK:
    1. Synthesize a psychological profile (Big Five + Holland Code). Use structure/feedback preferences to tailor the "Work Environment Analysis".
    2. Recommend 5-7 careers. 
       - If "Working Professional": Focus on pivot strategies.
       - **CRITICAL**: For each career, list REAL companies that hire for this role (e.g. Google, Ogilvy, ISRO, specialized firms).
    3. RECOMMEND EDUCATION:
       - If "University Degree": Recommend specific Universities.
    4. **SALARY**: Must be in the LOCAL CURRENCY of ${profile.country}. (e.g., if India, use ₹ LPA/Lakhs).
    5. Create a high-impact 90-day roadmap.
    
    Tone: Inspiring, warm, precise.
  `;

  try {
    const result = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: responseSchema,
        systemInstruction: "You are Neury, an expert AI career psychologist. You analyze deep psychometric data to provide life-changing career advice. You customize education plans based on user preference (Degree vs Upskilling)."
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

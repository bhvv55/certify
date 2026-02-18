
import { GoogleGenAI, Type } from "@google/genai";
import { VerificationResult, VerificationStatus } from "../types";

const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    status: {
      type: Type.STRING,
      description: "Must be exactly 'GENUINE', 'FAKE', or 'SUSPICIOUS'",
    },
    confidenceScore: {
      type: Type.NUMBER,
      description: "Aggregate authenticity score (0-100). Never return 0 unless severe visual artifacts exist.",
    },
    extractedData: {
      type: Type.OBJECT,
      properties: {
        candidateName: { type: Type.STRING },
        institution: { type: Type.STRING },
        certificateId: { type: Type.STRING },
        issueDate: { type: Type.STRING },
        qualification: { type: Type.STRING },
      },
      required: ["candidateName", "institution", "certificateId", "issueDate", "qualification"],
    },
    indicators: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          type: { type: Type.STRING },
          label: { type: Type.STRING },
          weight: { type: Type.NUMBER },
          score: { type: Type.NUMBER },
          explanation: { type: Type.STRING },
          detectedIssues: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
        },
        required: ["type", "label", "weight", "score", "explanation", "detectedIssues"],
      },
    },
    summaryExplanation: {
      type: Type.STRING,
    },
  },
  required: ["status", "confidenceScore", "extractedData", "indicators", "summaryExplanation"],
};

export const verifyCertificate = async (data: string, mimeType: string): Promise<VerificationResult> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) throw new Error("API_KEY missing.");

  const ai = new GoogleGenAI({ apiKey });
  const modelName = "gemini-3-flash-preview";

  const rawBase64 = data.includes(",") ? data.split(",")[1] : data;
  const currentDate = new Date().toISOString();
  const currentDateHuman = new Date().toDateString();

  const systemInstruction = `
    You are 'certifyAI' Forensic Core. Today is ${currentDateHuman}.
    
    AUDIT PROTOCOLS:
    1. TEMPORAL TOLERANCE: Apply a 6-month 'Early Issuance' buffer. Dates within 6 months of the future are 'Structural Variances' (-5 penalty), not forgeries.
    2. WEIGHTED FUSION: Base score 95. 
       - Logical Variances (Dates/Typos): -5 to -15.
       - Visual Artifacts (Cloning/Splicing): -30 to -60.
    3. FAIL-SAFE:
       - 85-100: GENUINE
       - 60-84: SUSPICIOUS (Flag for review)
       - <60: FAKE
    4. LANGUAGE: Use professional audit terms (e.g. 'Chronological Variance').
  `;

  const response = await ai.models.generateContent({
    model: modelName,
    contents: {
      parts: [
        { inlineData: { data: rawBase64, mimeType: mimeType.includes('pdf') ? 'application/pdf' : 'image/jpeg' } },
        { text: `Analyze authenticity. Today: ${currentDateHuman}.` },
      ],
    },
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: RESPONSE_SCHEMA,
      temperature: 0.1,
    },
  });

  const result = JSON.parse(response.text || "{}");
  
  return {
    id: `AUDIT-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
    timestamp: new Date().toISOString(),
    imageUrl: data,
    ...result,
  };
};

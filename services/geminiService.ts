import { GoogleGenAI, Type } from "@google/genai";
import { SignatureData } from "../types";

export const parseContactInfoWithGemini = async (text: string): Promise<Partial<SignatureData>> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found");
  }

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `Extract professional contact information from the following text to populate an email signature.
  
  Text: "${text}"
  
  Return the data in the specified JSON structure. If a field is missing, leave it as an empty string.
  For the 'name' field, try to find a full name.
  For 'logoUrl' and 'bannerUrl', ignore them unless there are explicit image URLs in the text (rare), otherwise leave empty.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          title: { type: Type.STRING },
          company: { type: Type.STRING },
          website: { type: Type.STRING },
          email: { type: Type.STRING },
          address: { type: Type.STRING },
          phone: { type: Type.STRING },
          disclaimer: { type: Type.STRING },
          socials: {
            type: Type.OBJECT,
            properties: {
              linkedin: { type: Type.STRING },
              twitter: { type: Type.STRING },
              youtube: { type: Type.STRING },
              instagram: { type: Type.STRING },
            }
          }
        }
      }
    }
  });

  if (response.text) {
    return JSON.parse(response.text) as Partial<SignatureData>;
  }
  
  throw new Error("Failed to parse data");
};
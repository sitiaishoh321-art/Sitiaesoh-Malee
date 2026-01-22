
import { GoogleGenAI, Type } from "@google/genai";
import { InfographicData, InfographicContent } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateInfographicContent = async (data: InfographicData): Promise<InfographicContent> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `ช่วยสร้างเนื้อหาอินโฟกราฟิกคณิตศาสตร์ภาษาไทย เรื่อง "${data.topic}" สำหรับนักเรียนชั้นประถมศึกษาปีที่ ${data.grade} 
    โดยมีเนื้อหาประกอบด้วย:
    1. หัวข้อที่น่าสนใจ (title)
    2. คำอธิบายสั้นๆ (subtitle)
    3. จุดสำคัญ 3-4 ข้อ (points) ที่สรุปเป็นประเด็นสั้นๆ เข้าใจง่าย (label และ description)
    4. บทสรุปปิดท้าย (summary)`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          subtitle: { type: Type.STRING },
          points: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                label: { type: Type.STRING },
                description: { type: Type.STRING }
              },
              required: ["label", "description"]
            }
          },
          summary: { type: Type.STRING }
        },
        required: ["title", "subtitle", "points", "summary"]
      }
    }
  });

  return JSON.parse(response.text.trim());
};

export const generateInfographicImage = async (topic: string): Promise<string> => {
  const prompt = `A very cute chibi style 2D sticker of a happy Thai student with math objects like a ruler, calculator, or numbers, 
  related to the topic: "${topic}". 
  Style: Japanese Chibi, cute sticker style, white thick border, soft pastel colors, clean white background, 
  high quality vector illustration, kawaii aesthetic. No text in the image.`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { text: prompt }
      ]
    },
    config: {
      imageConfig: {
        aspectRatio: "1:1"
      }
    }
  });

  let imageUrl = "";
  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      imageUrl = `data:image/png;base64,${part.inlineData.data}`;
      break;
    }
  }

  if (!imageUrl) throw new Error("Failed to generate image");
  return imageUrl;
};

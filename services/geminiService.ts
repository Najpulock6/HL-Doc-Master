import { GoogleGenAI } from "@google/genai";
import { FileData } from "../types";

const processFileWithGemini = async (
  fileData: FileData
): Promise<string> => {
  if (!fileData.base64) {
    throw new Error("File content is missing");
  }

  // Remove data URL prefix (e.g., "data:application/pdf;base64,")
  const base64Data = fileData.base64.split(',')[1];
  const mimeType = fileData.file.type;

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  // Using Gemini 3 Pro for advanced layout analysis and complex document understanding.
  // This serves as the "powerful alternative" to the standard Flash model.
  const modelId = 'gemini-3-pro-preview'; 
  
  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Data
            }
          },
          {
            text: `You are an expert document converter. Your goal is to convert the provided document into clean, well-structured Markdown while preserving the original layout as faithfully as possible.

            Instructions:
            1. **Layout Preservation**: Maintain the visual hierarchy. Use headers (#, ##, ###) for titles.
            2. **Tables**: Detect tables and render them as Markdown tables.
            3. **Lists**: Preserve bullet points and numbered lists.
            4. **Content**: Extract all text. If the input is an image, perform OCR.
            5. **Output**: Return ONLY the Markdown content. Do not add any conversational filler like "Here is the text".
            `
          }
        ]
      }
    });

    return response.text || "";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Document analysis failed. Please check your API key and ensure it has access to the Gemini 3 Pro model.");
  }
};

export const GeminiService = {
  processFile: processFileWithGemini
};
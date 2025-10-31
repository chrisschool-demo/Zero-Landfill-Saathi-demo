import { GoogleGenAI, Type } from '@google/genai';
import { SegregationInfo, WasteCategory } from '../types';

let ai: GoogleGenAI | null = null;

const getAiInstance = () => {
  if (!ai) {
    const apiKey = process.env.API_KEY;
    if (apiKey) {
      ai = new GoogleGenAI({ apiKey });
    }
  }
  return ai;
};

// Helper to convert a File object to a base64 string
export const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve((reader.result as string).split(',')[1]); // Remove the data URI prefix
      reader.onerror = error => reject(error);
    });
};

const schema = {
  type: Type.OBJECT,
  properties: {
    itemName: { type: Type.STRING, description: 'The name of the waste item identified from the image or text.' },
    category: {
      type: Type.STRING,
      enum: [WasteCategory.Wet, WasteCategory.Dry, WasteCategory.EWaste, WasteCategory.Hazardous],
      description: 'The category of the waste.'
    },
    instructions: { type: Type.STRING, description: 'Simple, scannable instructions for disposal.' },
    binColor: {
      type: Type.STRING,
      enum: ['Green', 'Blue', 'Black', 'Red'],
      description: 'The color of the designated disposal bin.'
    },
    notes: { type: Type.STRING, description: 'Optional helpful notes, e.g., "Rinse before disposal".' }
  },
  required: ['itemName', 'category', 'instructions', 'binColor'],
};

interface SegregationQuery {
    text?: string;
    image?: {
        base64: string;
        mimeType: string;
    };
}

export const getSegregationInfo = async (query: SegregationQuery): Promise<SegregationInfo | null> => {
  const geminiAi = getAiInstance();

  if (!geminiAi) {
    console.log("Using mock data because API_KEY is not set.");
    const mockItemName = query.text || "item from image";
    const mockCategories: WasteCategory[] = [WasteCategory.Wet, WasteCategory.Dry, WasteCategory.EWaste, WasteCategory.Hazardous];
    const mockBinColors: ('Green' | 'Blue' | 'Black' | 'Red')[] = ['Green', 'Blue', 'Black', 'Red'];
    const randomIndex = Math.floor(Math.random() * 4);
    
    return {
        itemName: mockItemName,
        category: mockCategories[randomIndex],
        instructions: `This is a mock instruction for segregating ${mockItemName}. Please place it in the correct bin.`,
        binColor: mockBinColors[randomIndex],
        notes: "This is a mock response. Configure your Gemini API key for live data."
    };
  }
  
  try {
    const parts = [];
    let prompt = '';

    if (query.image) {
        parts.push({
            inlineData: {
                mimeType: query.image.mimeType,
                data: query.image.base64,
            }
        });
        prompt = 'Identify this item and provide waste segregation details for it in India.';
    } else if (query.text) {
        prompt = `Provide waste segregation details for the item: "${query.text}" in the context of India.`;
    } else {
        throw new Error('Query must contain either text or an image.');
    }
    parts.push({ text: prompt });

    const response = await geminiAi.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts },
      config: {
        systemInstruction: 'You are an expert on solid waste management in India. Your role is to provide clear, concise, and accurate waste segregation information for common household items. Respond only with the JSON object defined in the schema.',
        responseMimeType: "application/json",
        responseSchema: schema
      }
    });
    
    const jsonString = response.text.trim();
    const data = JSON.parse(jsonString);
    
    if (data.itemName && data.category && data.instructions && data.binColor) {
      return data as SegregationInfo;
    }
    
    return null;
  } catch (error) {
    console.error("Error fetching segregation info from Gemini API:", error);
    return null;
  }
};

import { GoogleGenAI } from "@google/genai";

// Use process.env.API_KEY directly for initialization as per guidelines.
// Always create a new GoogleGenAI instance inside the function call to ensure the latest API key is used.
export const identifyDateFromImage = async (base64Image: string): Promise<{ name: string; confidence: number; description: string }> => {
  const ai = new GoogleGenAI({ apiKey: process.env.EXPO_PUBLIC_API_KEY || '' });
  
  const prompt = `Identify this date variety found in the UAE. Provide the name (from: Khalas, Barhi, Medjool, Fard, Lulu), a confidence score (0-1), and a 20-word description. Output format: JSON { "name": "...", "confidence": 0.9, "description": "..." }`;
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-flash-lite-latest',
      contents: {
        parts: [
          { inlineData: { mimeType: 'image/jpeg', data: base64Image } },
          { text: prompt }
        ]
      }
    });
    
    // Access the .text property directly instead of calling it as a function.
    const text = response.text || "{}";
    return JSON.parse(text.replace(/```json|```/g, ""));
  } catch (error) {
    console.error("AI Error:", error);
    // Fallback for demo if API fails
    return { name: "Khalas", confidence: 0.85, description: "Identified as a premium Khalas date, common in UAE hospitality." };
  }
};

export const getPersonalityMatching = async (answers: string[]): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.EXPO_PUBLIC_API_KEY || '' });
  const prompt = `Based on these personality traits: ${answers.join(", ")}, which UAE date variety best represents this person? (Khalas, Barhi, Medjool, Fard, Lulu). Return ONLY the name.`;
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-flash-lite-latest',
      contents: prompt
    });
    // Access the .text property directly as per guidelines.
    return response.text?.trim() || "Khalas";
  } catch {
    return "Medjool";
  }
};

// AI Quiz Master — generates fresh trivia questions about UAE date culture
export const generateAIQuiz = async (): Promise<{ question: string; options: string[]; answer: string }[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.EXPO_PUBLIC_API_KEY || '' });
  const prompt = `Generate 3 unique multiple-choice trivia questions about UAE date culture, Emirati traditions involving dates, date palm farming, or specific date varieties (Khalas, Barhi, Medjool, Fard, Lulu).

Requirements:
- Each question must have exactly 4 options
- Questions should be educational and interesting
- Mix difficulty: 1 easy, 1 medium, 1 hard
- Topics can include: date nutrition, history, cultivation, UAE geography, cultural traditions, recipes, Arabic terminology

Return ONLY valid JSON array, no markdown:
[{"question":"...","options":["A","B","C","D"],"answer":"A"}]`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-flash-lite-latest',
      contents: prompt
    });
    const text = response.text || "[]";
    return JSON.parse(text.replace(/```json|```/g, "").trim());
  } catch (error) {
    console.error("AI Quiz Error:", error);
    return [];
  }
};

// AI Date Detective — generates a poetic mystery clue about a random date variety
export const generateDateDetective = async (targetDate: string): Promise<{ clue: string }> => {
  const ai = new GoogleGenAI({ apiKey: process.env.EXPO_PUBLIC_API_KEY || '' });
  const prompt = `You are a mysterious Emirati storyteller. Write a 2-3 sentence poetic riddle/clue about the "${targetDate}" date variety from the UAE. Do NOT mention the date's name. Use metaphors about its taste, texture, origin, or cultural significance. Make it beautiful and mysterious.

Return ONLY valid JSON, no markdown:
{"clue":"..."}`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-flash-lite-latest',
      contents: prompt
    });
    const text = response.text || '{"clue":"A sweet treasure from the desert sands..."}';
    return JSON.parse(text.replace(/```json|```/g, "").trim());
  } catch (error) {
    console.error("AI Detective Error:", error);
    return { clue: "Born from ancient sands, this treasure carries the sweetness of heritage in every bite..." };
  }
};

export interface PremiumRecipe {
  title: string;
  category: "Dessert" | "Beverage" | "Main Course" | "Healthy Snack";
  prepTime: string;
  ingredients: string[];
  steps: string[];
}

export const generatePremiumRecipe = async (): Promise<PremiumRecipe[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.EXPO_PUBLIC_API_KEY || '' });
  const prompt = `You are a master Emirati chef. Generate 3 unique, authentic gourmet recipes that feature dates (e.g., Khalas, Medjool, Barhi) as a star ingredient. Mix it up: desserts, savory dishes, and drinks.

Return ONLY a valid JSON array containing exactly 3 recipes in this exact format, with NO markdown formatting around it:
[
  {
    "title": "Recipe Name",
    "category": "Dessert",
    "prepTime": "20 mins",
    "ingredients": ["1 cup flour", "10 Khalas dates, pitted"],
    "steps": ["Step 1...", "Step 2..."]
  }
]`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-flash-lite-latest',
      contents: prompt
    });
    const text = response.text || "[]";
    return JSON.parse(text.replace(/```json|```/g, "").trim());
  } catch (error) {
    console.error("AI Recipe Error:", error);
    return [{
      title: "Classic Date Bathieth",
      category: "Dessert",
      prepTime: "25 mins",
      ingredients: ["2 cups whole wheat flour", "1 cup pitted dates", "1/2 cup ghee", "1 tsp cardamom powder", "Pinch of saffron"],
      steps: ["Roast the flour in a pan over medium heat until golden brown, then let it cool.", "In a separate pan, warm the ghee, add dates, and mash them gently until soft.", "Combine the roasted flour, cardamom, saffron, and date mixture. Knead until well blended.", "Shape into small balls or press into a dish. Serve with Arabic coffee."]
    }];
  }
};

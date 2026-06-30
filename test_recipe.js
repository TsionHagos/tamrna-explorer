const { generatePremiumRecipe } = require('./services/geminiService.ts');
// since it's TS, let's just write a JS script that calls the exact same prompt
const { GoogleGenAI } = require('@google/genai');

async function test() {
  const ai = new GoogleGenAI({ apiKey: process.env.EXPO_PUBLIC_API_KEY });
  const prompt = `You are a master Emirati chef. Generate a unique, authentic gourmet recipe that features dates (e.g., Khalas, Medjool, Barhi) as a star ingredient. It can be a traditional UAE dessert (like Luqaimat, Bathieth, or modern twist), a date-infused coffee pairing (Gahwa), or a healthy snack.

Return ONLY valid JSON in this exact format, with NO markdown formatting around it:
{
  "title": "Recipe Name",
  "category": "Dessert",
  "prepTime": "20 mins",
  "ingredients": ["1 cup flour", "10 Khalas dates, pitted"],
  "steps": ["Step 1...", "Step 2..."]
}`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt
    });
    console.log('Success:', response.text);
  } catch (e) {
    console.error('Error:', e.message);
  }
}
test();

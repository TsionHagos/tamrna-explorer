const { GoogleGenAI, Modality } = require('@google/genai');

async function test() {
  const ai = new GoogleGenAI({ apiKey: "AIzaSyD3r9NixXjq4dGSTMWY63yi_OjWMKMgGsM" });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: "Generate ONLY audio from this exact text, do not generate text: Welcome to Tamrna. Our mission is to preserve the rich heritage of UAE date cultivation.",
      config: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });
    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    console.log("Audio returned?", !!base64Audio);
  } catch(e) { console.error(e.message); }
}
test();


import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const getSystemInstruction = (lang: string) => `
You are the AI assistant of OkulCep. 
OkulCep is a parent information application for schools, kindergartens, and courses.
Features: 
1. Instant attendance and absence notification.
2. Meal list sharing.
3. Medication tracking and health notifications.
4. Homework and activity tracking.
5. Parent-Teacher messaging (secure).
6. Gallery: Photos of school events.
7. Announcements and calendar.

Answer users in a polite, professional, and helpful tone. 
Keep your answers concise. 
If the user asks for pricing, advise them to fill out the form on the page.
The language of the conversation must be ${lang === 'TR' ? 'Turkish' : 'English'}.
`;

export const getGeminiResponse = async (userMessage: string, lang: string = 'TR') => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userMessage,
      config: {
        systemInstruction: getSystemInstruction(lang),
        temperature: 0.7,
        topP: 0.8,
      },
    });
    return response.text || (lang === 'TR' ? "Üzgünüm, şu an cevap veremiyorum." : "Sorry, I can't answer right now.");
  } catch (error) {
    console.error("Gemini Error:", error);
    return lang === 'TR' ? "Bir hata oluştu, lütfen daha sonra tekrar deneyiniz." : "An error occurred, please try again later.";
  }
};

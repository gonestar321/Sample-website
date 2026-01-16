
import { GoogleGenAI, Type } from "@google/genai";

// Use a safer way to retrieve the API key that won't throw ReferenceErrors
const getApiKey = (): string => {
  try {
    // This is specifically injected by the environment
    return process.env.API_KEY || '';
  } catch (e) {
    console.warn("API Key environment variable access failed. Real-time insights may be unavailable.");
    return '';
  }
};

const apiKey = getApiKey();

export async function getAIInsight(topic: string) {
  if (!apiKey) {
    return {
      topic,
      content: "Strategic insights are currently in offline mode. Please ensure the API key is configured to enable AI-powered synthesis.",
      references: ["Configuration Required", "Offline Mode"]
    };
  }

  const ai = new GoogleGenAI({ apiKey });

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide a high-level strategic insight for an executive about the future of ${topic} in the next 5 years. Focus on actionable wisdom and transformation.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            topic: { type: Type.STRING },
            content: { type: Type.STRING },
            references: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["topic", "content", "references"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error fetching AI insight:", error);
    return {
      topic,
      content: "The strategy synthesis engine encountered an interruption. Please try another topic or verify connectivity.",
      references: ["Connection Error", "Retry Suggested"]
    };
  }
}

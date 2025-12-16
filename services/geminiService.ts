import { GoogleGenAI } from "@google/genai";
import { MODULES, SYSTEM_DESCRIPTION } from "../constants";

// Construct a context string based on the application data
const buildContext = () => {
  let context = `Você é o CosmoBot, um assistente virtual especialista no "Sistema de Inovação Cosmobrasil de Ecossistema de Circularidade".\n\n`;
  context += `VISÃO GERAL DO SISTEMA:\n${SYSTEM_DESCRIPTION}\n\n`;

  MODULES.forEach(mod => {
    context += `MÓDULO ${mod.id}: ${mod.title}\n`;
    context += `Definição: ${mod.definition}\n`;
    context += `Contexto: ${mod.context}\n`;
    context += `Impacto: ${mod.impact}\n`;
    context += `Futuro: ${mod.stages.join(' -> ')}\n\n`;
  });

  context += `Sua missão é explicar esses conceitos de forma didática, encorajadora e técnica quando necessário. Se o usuário perguntar sobre algo fora desse escopo, traga gentilmente a conversa de volta para a economia circular e o projeto Cosmobrasil.`;
  return context;
};

export const sendMessageToGemini = async (userMessage: string): Promise<string> => {
  const apiKey =
    import.meta.env.VITE_GEMINI_API_KEY ||
    import.meta.env.GEMINI_API_KEY ||
    (typeof process !== 'undefined'
      ? process.env.GEMINI_API_KEY || process.env.API_KEY
      : undefined);

  if (!apiKey || apiKey === 'PLACEHOLDER_API_KEY') {
    return "Erro de configuração: Chave de API não configurada. Defina VITE_GEMINI_API_KEY (ou GEMINI_API_KEY) e publique novamente.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey });

    // We utilize the generation config to ensure concise and relevant answers
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userMessage,
      config: {
        systemInstruction: buildContext(),
        temperature: 0.7,
        maxOutputTokens: 500,
      }
    });

    return response.text || "Desculpe, não consegui processar sua resposta no momento.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Ocorreu um erro ao conectar com a inteligência do sistema. Tente novamente mais tarde.";
  }
};

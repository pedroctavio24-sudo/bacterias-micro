
import { GoogleGenAI, Type } from "@google/genai";
import { BacteriaType, ClinicalCase, ClinicalCategory } from "../types";
import { SYSTEM_INSTRUCTION, BACTERIA_DATA } from "../constants";

// Initialize the API client
const apiKey = process.env.API_KEY || ''; 
const ai = new GoogleGenAI({ apiKey });

export const generateClinicalCases = async (
  bacteria: BacteriaType,
  category: ClinicalCategory,
  count: number = 3
): Promise<ClinicalCase[]> => {
  if (!apiKey) {
    console.error("API Key is missing provided");
    throw new Error("API Key configuration missing");
  }

  const bacteriaInfo = BACTERIA_DATA[bacteria];
  
  let contextDescription = "";
  let focusInstructions = "";

  if (category === 'UPPER') {
    contextDescription = "INFECÇÕES RESPIRATÓRIAS ALTAS (IVAS)";
    focusInstructions = "Foque em Faringite, Otite, Sinusite. Descreva orofaringe e otoscopia.";
  } else if (category === 'LOWER') {
    contextDescription = "INFECÇÕES RESPIRATÓRIAS BAIXAS (Pneumonia/Bronquite)";
    focusInstructions = "Foque em Pneumonia/NAC. Descreva ausculta pulmonar e RX de tórax.";
  } else if (category === 'CNS') {
    contextDescription = "INFECÇÕES DO SISTEMA NERVOSO CENTRAL (Meningite)";
    focusInstructions = "Foque OBRIGATORIAMENTE em Meningite. Descreva Sinais Meníngeos (Rigidez de nuca, Kernig, Brudzinski), Estado Mental e ANÁLISE DO LÍQUOR (LCR - Células, Glicose, Proteínas).";
  } else if (category === 'ITU') {
    contextDescription = "INFECÇÕES DO TRATO URINÁRIO (Cistite/Pielonefrite)";
    focusInstructions = "Foque em Disúria, Polaciúria, Dor Lombar/Suprapúbica e Febre. Descreva exame de urina (Nitrito, Leucócitos, pH) e Urocultura. Diferencie Cistite de Pielonefrite.";
  }
  
  const prompt = `
    Gere exatamente ${count} casos clínicos distintos focados na bactéria: ${bacteria}.
    
    CONTEXTO CLÍNICO OBRIGATÓRIO: ${contextDescription}.
    
    Detalhes da bactéria (Baseado em literatura médica e dados fornecidos):
    - Morfologia: ${bacteriaInfo.morphology}
    - Epidemiologia: ${bacteriaInfo.epidemiology}
    - Virulência: ${bacteriaInfo.virulenceFactors}
    - Manifestações: ${bacteriaInfo.clinicalManifestations}
    - Tratamento Padrão: ${bacteriaInfo.treatment}

    Diretrizes Específicas:
    ${focusInstructions}
    
    Se a bactéria for E. coli, S. agalactiae ou outras que causam múltiplas doenças, o quadro clínico DEVE ser estritamente ${category}.
    
    A resposta DEVE ser um array JSON.
  `;

  try {
    // Using gemini-2.5-flash-lite for fast response generation
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-lite',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING, description: "Unique ID" },
              title: { type: Type.STRING, description: "Catchy title in Portuguese" },
              patientProfile: { type: Type.STRING, description: "Age, gender, comorbidities" },
              symptoms: { type: Type.STRING, description: "History of Present Illness" },
              physicalExam: { type: Type.STRING, description: "Physical findings (include LCR/CSF if CNS, Urine if ITU)" },
              question: { type: Type.STRING, description: "Question for the student" },
              diagnosis: { type: Type.STRING, description: "Diagnosis" },
              treatment: { type: Type.STRING, description: "Treatment" },
              explanation: { type: Type.STRING, description: "Explanation" },
            },
            required: ["id", "title", "patientProfile", "symptoms", "physicalExam", "question", "diagnosis", "treatment", "explanation"],
          },
        },
      },
    });

    if (response.text) {
      const data = JSON.parse(response.text);
      return data as ClinicalCase[];
    }
    return [];
  } catch (error) {
    console.error("Error generating cases:", error);
    throw error;
  }
};

export const askBacteriaBot = async (
  bacteria: BacteriaType,
  question: string,
  useThinking: boolean = false
): Promise<string> => {
  if (!apiKey) return "Erro: Chave API não configurada.";

  const info = BACTERIA_DATA[bacteria];

  const prompt = `
    Você é um assistente especialista em microbiologia clínica.
    O aluno está estudando a bactéria: "${info.name}".
    
    CONTEXTO (DADOS FORNECIDOS):
    - Morfologia: ${info.morphology}
    - Epidemiologia: ${info.epidemiology}
    - Fatores de Virulência: ${info.virulenceFactors}
    - Manifestações Clínicas: ${info.clinicalManifestations}
    - Complicações: ${info.complications}
    - Diagnóstico: ${info.diagnosis || 'Cultivo padrão'}
    - Tratamento: ${info.treatment}
    - Classificação: ${info.classification || 'N/A'}

    PERGUNTA DO ALUNO: "${question}"

    INSTRUÇÕES:
    1. Responda de forma direta, educativa e baseada estritamente nos dados fornecidos acima e em conhecimento médico geral confiável se houver lacunas.
    2. Se a pergunta fugir do tema microbiologia/medicina, redirecione o aluno.
    3. Responda em Português.
    4. Seja conciso (máximo 3 parágrafos).
  `;

  try {
    // Use gemini-3-pro-preview with thinking budget if useThinking is true (Complex/Reasoning mode)
    // Use gemini-2.5-flash-lite if useThinking is false (Fast mode)
    const model = useThinking ? 'gemini-3-pro-preview' : 'gemini-2.5-flash-lite';
    
    const config = useThinking ? {
      thinkingConfig: { thinkingBudget: 32768 }
    } : undefined;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: config
    });
    return response.text || "Sem resposta.";
  } catch (error) {
    console.error("Chat error:", error);
    return "Desculpe, ocorreu um erro ao processar sua pergunta.";
  }
};

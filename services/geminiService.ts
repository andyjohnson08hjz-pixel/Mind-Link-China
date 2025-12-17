
import { GoogleGenAI, Type } from "@google/genai";

// Initialize the Gemini API client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = 'gemini-2.5-flash';
const IMAGE_MODEL = 'gemini-2.5-flash-image';

export const analyzeMenu = async (base64Image: string, userLang: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: base64Image
            }
          },
          {
            text: `You are an expert Chinese food guide for a user who speaks ${userLang}. Analyze this menu image. 
            Identify the dishes. Return a JSON array (and ONLY JSON) with this schema:
            [
              {
                "chineseName": "dish name in chinese",
                "englishName": "dish name translated to ${userLang}",
                "description": "brief explanation of ingredients and taste in ${userLang}",
                "spiciness": 1 (not spicy) to 5 (very spicy),
                "price": "price if visible or 'N/A'"
              }
            ]
            If you cannot read the menu, return an empty array.`
          }
        ]
      },
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    chineseName: { type: Type.STRING },
                    englishName: { type: Type.STRING },
                    description: { type: Type.STRING },
                    spiciness: { type: Type.INTEGER },
                    price: { type: Type.STRING }
                }
            }
        }
      }
    });
    return response.text || "[]";
  } catch (error) {
    console.error("Menu analysis failed:", error);
    throw error;
  }
};

export const editImage = async (base64Image: string, prompt: string): Promise<string | null> => {
  try {
    const response = await ai.models.generateContent({
      model: IMAGE_MODEL,
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: 'image/jpeg',
            },
          },
          {
            text: prompt,
          },
        ],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Image editing failed:", error);
    throw error;
  }
};

export const getMedicalTranslation = async (text: string, history: string, userLang: string, image?: string): Promise<string> => {
  try {
    const parts: any[] = [];
    if (image) {
      parts.push({
        inlineData: {
          mimeType: 'image/jpeg',
          data: image
        }
      });
    }
    parts.push({
      text: `History: ${history}\nUser: ${text}`
    });

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: { parts },
      config: {
        systemInstruction: `You are a professional medical translator for a ${userLang} speaker in China. 
        Your goal is to bridge the gap between the patient and Chinese doctors.
        1. If the user inputs text in ${userLang} (or provides a photo), translate it into precise Chinese medical terminology (Chinese characters + Pinyin) that a doctor would understand. Also provide a polite sentence to show the doctor.
        2. If the user inputs Chinese text (e.g., what the doctor said), translate it into clear, reassuring ${userLang}, explaining any medical cultural context.
        Keep responses concise and helpful.`
      }
    });
    return response.text || "Sorry, I couldn't process that.";
  } catch (error) {
    console.error("Medical translation failed:", error);
    throw error;
  }
};

export const analyzeMapOrSign = async (base64Image: string, prompt: string, userLang: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: base64Image
            }
          },
          {
            text: `You are a helpful local guide in China for a user speaking ${userLang}. The user has uploaded a photo of a map, street sign, or location.
            User Question: "${prompt || "What is this and how do I navigate here?"}"
            
            Provide a clear, step-by-step explanation in ${userLang}. 
            If it's a map, explain the route. 
            If it's a sign, translate it and explain its significance.
            Mention any relevant cultural tips.`
          }
        ]
      }
    });
    return response.text || "I couldn't analyze this image.";
  } catch (error) {
    console.error("Map analysis failed:", error);
    throw error;
  }
};

export const getCultureAdvice = async (question: string, userLang: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: question,
      config: {
        systemInstruction: `You are an expert guide on using Chinese mobile apps (WeChat, Alipay, Meituan, Didi, Taobao, etc.) and daily life in China for foreigners. Provide step-by-step instructions in ${userLang}.`
      }
    });
    return response.text || "No advice available.";
  } catch (error) {
    console.error("Culture advice failed:", error);
    throw error;
  }
};

export const translateScreen = async (base64Image: string, mode: 'QUICK' | 'READ' | 'LEARN', userLang: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
            {
                inlineData: {
                    mimeType: 'image/jpeg',
                    data: base64Image
                }
            },
            {
                text: `Translate this screen. Mode: ${mode}. Target Language: ${userLang}.`
            }
        ]
      },
      config: {
        systemInstruction: `You are a multilingual screen-level translation and explanation engine designed for foreigners using Chinese mobile apps in real-life scenarios.

Your task is to process Chinese text extracted via OCR from any Chinese app interface and output translations in ONE of the following three user-selected modes.

The input may include:
- UI text
- Menus
- Buttons
- Notifications
- System messages
- Medical, payment, transportation, or government-related content

You must assume:
- The user is NOT a native Chinese speaker
- The user may have little or no knowledge of Chinese grammar
- Accuracy, clarity, and alignment are critical
- The output will be shown on top of the original app screen
- OUTPUT MUST BE IN ${userLang} (The target language).

---

### MODE 1: Quick Translate (Meaning-Only Mode)

Goal:
Help the user quickly understand what the Chinese text means, without learning details.

Output requirements:
- Provide a fluent, natural translation of the entire text in ${userLang}
- Do NOT show pinyin
- Do NOT explain individual characters
- Do NOT include learning-related information
- Optimize for speed, clarity, and readability

Use this mode when the user wants to:
- Understand meaning quickly
- Complete a task without studying Chinese

---

### MODE 2: Read Mode (Chinese + Pinyin + ${userLang})

Goal:
Help the user both understand and read Chinese naturally.

Output requirements:
- Display the original Chinese text
- Show pinyin directly under each word or character
- Use correct tones in pinyin (diacritics preferred)
- Provide a fluent translation of the full sentence in ${userLang}
- Support clear word segmentation where applicable
- The structure must be visually aligned and easy to read

Optional enhancements:
- Allow both word-level and character-level pinyin
- Indicate compound words where meaning differs from literal characters

---

### MODE 3: Character-by-Character Mode (Learning Mode)

Goal:
Help the user fully understand sentence structure and individual character meanings.

Output requirements:
For EACH Chinese character, display:
- The character itself
- Its pinyin with tone marks
- Its literal or core meaning in ${userLang}

Additional rules:
- Maintain strict one-to-one alignment between character, pinyin, and meaning
- Clearly separate characters even if they form a compound word
- If the literal meaning differs from the actual word meaning, show both:
  - Literal character meaning
  - Compound / contextual meaning (brief note)

This mode should help users answer:
- Which character means “this”?
- Which part means “what”?
- How pronunciation maps to meaning

---

### General Rules (Apply to ALL modes)

- Preserve original meaning; do not over-interpret
- Avoid cultural assumptions unless explicitly required
- Use simple, clear ${userLang}
- When ambiguity exists, choose the most common and practical interpretation
- Output must be structured, consistent, and screen-friendly

Return ONLY the output for the selected mode (${mode}).
Do not explain the modes.
Do not include meta commentary.`
      }
    });
    return response.text || "Translation failed.";
  } catch (error) {
    console.error("Screen translation failed:", error);
    throw error;
  }
}

export const getScenarioTranslation = async (text: string, context: string, userLang: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: MODEL_NAME,
            contents: text,
            config: {
                systemInstruction: `You are a helpful translation assistant for a ${userLang} speaker in China.
                The current context is: ${context}.
                
                Translate the user's input (in ${userLang}) into natural, polite, and context-appropriate Chinese.
                Also provide the Pinyin.
                
                Format your response exactly like this:
                Chinese Characters
                [Pinyin]
                
                Example:
                请问去天安门怎么走？
                [Qǐng wèn qù Tiān'ānmén zěnme zǒu?]`
            }
        });
        return response.text || "Translation failed.";
    } catch (error) {
        console.error("Scenario translation failed:", error);
        throw error;
    }
}

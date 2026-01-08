import { GoogleGenAI } from "@google/genai";
import { Product } from '../types';

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const checkDrugInteractions = async (drugs: Product[], patientConditions: string = ""): Promise<string> => {
  if (!apiKey) return "API Key not configured.";
  
  const drugList = drugs.map(d => `${d.name} (${d.genericName})`).join(', ');
  
  const prompt = `
    Role: You are a Clinical Pharmacist Assistant.
    Task: specific analysis of potential interactions between these drugs: ${drugList}.
    Patient Conditions (if any): ${patientConditions || "None stated"}.
    
    Output Format:
    1. **Severe Interactions**: (List or "None")
    2. **Moderate Interactions**: (List or "None")
    3. **Common Side Effects**: (Brief summary)
    4. **Recommendation**: (Proceed or Consult Doctor)
    
    Keep it concise and professional.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "No response generated.";
  } catch (error) {
    console.error("Gemini Interaction Check Failed", error);
    return "Unable to verify interactions at this time. Please consult manual resources.";
  }
};

export const getInventoryInsights = async (inventory: Product[]): Promise<string> => {
    if (!apiKey) return "API Key not configured.";

    // Simplify inventory for token limit
    const inventorySummary = inventory.map(p => `${p.name}: Stock ${p.stock}, Expires ${p.expiryDate}`).join('\n');

    const prompt = `
      Analyze this pharmacy inventory list:
      ${inventorySummary}

      Identify:
      1. Items expiring within the next 6 months.
      2. Items with critically low stock (assume < 20 is low).
      3. Suggest a generic restocking priority list.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: prompt,
        });
        return response.text || "No insights generated.";
    } catch (error) {
        console.error("Gemini Inventory Insight Failed", error);
        return "Unable to analyze inventory.";
    }
}
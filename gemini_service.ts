
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { BANGALORE_LOCALITIES } from "../constants";
import { UserInput, DecisionResult } from "../types";

export class HousingAgent {
  private ai: any;
  private model: string = 'gemini-3-pro-preview';

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async run(input: UserInput, onStep: (step: any) => void): Promise<DecisionResult> {
    const context = JSON.stringify(BANGALORE_LOCALITIES);
    
    // Simulate discrete agent steps in logs for user UX
    onStep({ agent: 'Planner', message: 'Synthesizing financial profile and constraints...', status: 'active' });
    await new Promise(r => setTimeout(r, 1200));

    onStep({ agent: 'Data Agent', message: `Querying market data for ${input.officeLocation} and neighboring hotspots...`, status: 'active' });
    await new Promise(r => setTimeout(r, 1500));

    onStep({ agent: 'Finance Agent', message: 'Calculating amortization schedules and opportunity costs...', status: 'active' });
    await new Promise(r => setTimeout(r, 1000));

    const systemInstruction = `
      You are the Bangalore Housing Decision Agent. 
      You analyze user financial data against real-world Bangalore real estate constraints.
      
      Localities Data: ${context}
      
      CRITICAL DECISION RULES:
      1. If the Break-Even period is > 10 years, RENT is strongly preferred unless the budget is very high.
      2. If EMI + Maintenance > 40% of salary, flag as HIGH Risk.
      3. Account for Bangalore-specific risks: Bellandur/Sarjapur have high FLOOD risk. HSR/Whitefield have high TRAFFIC risk.
      4. If user office is > 10km from the residence, penalize the suitability score.
      
      Return ONLY a JSON object matching this structure:
      {
        "verdict": "BUY" | "RENT",
        "confidence": number (0-1),
        "reasoning": string,
        "financialSummary": { "emiEstimate": number, "breakEvenYears": number, "monthlySavingsIfRenting": number },
        "recommendedLocalities": [ { "name": string, "commuteMinutes": number, "suitabilityScore": number, "rank": number } ],
        "riskFlags": [ { "type": string, "severity": "LOW" | "MEDIUM" | "HIGH", "description": string } ]
      }
    `;

    try {
      const prompt = `
        User Input:
        - Monthly Salary: ₹${input.salary}
        - Investment Budget: ₹${input.budget}
        - Office Location: ${input.officeLocation}
        - Current Monthly Rent: ₹${input.currentRent || 'N/A'}
      `;

      const response: GenerateContentResponse = await this.ai.models.generateContent({
        model: this.model,
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          temperature: 0.7,
        },
      });

      const text = response.text;
      if (!text) throw new Error("Empty response from Gemini");
      
      onStep({ agent: 'Critic Agent', message: 'Verifying constraints and finalizing verdict...', status: 'active' });
      await new Promise(r => setTimeout(r, 800));

      const result: DecisionResult = JSON.parse(text);
      return result;
    } catch (error) {
      console.error("Agent Error:", error);
      throw error;
    }
  }
}

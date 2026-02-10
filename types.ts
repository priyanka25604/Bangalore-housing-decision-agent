
export interface LocalityData {
  name: string;
  avgBuyPricePerSqFt: number;
  avgMonthlyRent: number;
  trafficScore: number; // 0-10 (10 is worst)
  floodRiskScore: number; // 0-10 (10 is worst)
  amenitiesScore: number; // 0-10 (10 is best)
  growthPotential: number; // percentage
  topEmployers: string[];
}

export interface UserInput {
  salary: number;
  budget: number;
  officeLocation: string;
  currentRent?: number;
}

export interface DecisionResult {
  verdict: 'BUY' | 'RENT';
  confidence: number;
  reasoning: string;
  financialSummary: {
    emiEstimate: number;
    breakEvenYears: number;
    monthlySavingsIfRenting: number;
  };
  recommendedLocalities: Array<{
    name: string;
    commuteMinutes: number;
    suitabilityScore: number;
    rank: number;
  }>;
  riskFlags: Array<{
    type: 'TRAFFIC' | 'FLOOD' | 'AFFORDABILITY' | 'COMMUTE';
    severity: 'LOW' | 'MEDIUM' | 'HIGH';
    description: string;
  }>;
}

export interface AgentStep {
  id: string;
  agent: 'Planner' | 'Data Agent' | 'Finance Agent' | 'Critic Agent';
  message: string;
  status: 'pending' | 'active' | 'completed' | 'error';
  timestamp: number;
}

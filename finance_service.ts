
import { INTEREST_RATE, LOAN_TENURE_YEARS } from '../constants';

export const calculateEMI = (principal: number): number => {
  const r = (INTEREST_RATE / 12) / 100;
  const n = LOAN_TENURE_YEARS * 12;
  return principal * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
};

export const calculateBreakEvenYears = (
  buyPrice: number,
  monthlyRent: number,
  appreciationRate: number = 0.07,
  rentInflation: number = 0.05
): number => {
  let buyCost = buyPrice * 0.08; // 8% initial registration/taxes
  let cumulativeRent = 0;
  let currentRent = monthlyRent;
  
  for (let year = 1; year <= 30; year++) {
    cumulativeRent += (currentRent * 12);
    currentRent *= (1 + rentInflation);
    
    // Simplified breakeven: when total rent paid exceeds original cost (conservative)
    // Or when equity gain + savings > buy costs
    if (cumulativeRent > buyCost + (buyPrice * 0.5)) { // 0.5 factor for interest
      return year;
    }
  }
  return 30;
};

export const getCommuteMinutes = (origin: string, destination: string): number => {
  // Mock commute matrix for Bangalore (simplified)
  const hotspots: Record<string, Record<string, number>> = {
    "Whitefield": { "Bellandur": 45, "Indiranagar": 55, "HSR Layout": 60, "Whitefield": 10 },
    "Bellandur": { "Whitefield": 45, "HSR Layout": 25, "Electronic City": 40, "Bellandur": 10 },
    "HSR Layout": { "Bellandur": 25, "Koramangala": 20, "HSR Layout": 10 },
    "Electronic City": { "HSR Layout": 40, "Indiranagar": 70, "Electronic City": 10 },
    "Indiranagar": { "Whitefield": 55, "Manyata Tech Park Area": 40, "Indiranagar": 10 }
  };

  const time = hotspots[origin]?.[destination] || hotspots[destination]?.[origin] || 60;
  return time;
};

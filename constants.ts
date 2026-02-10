
import { LocalityData } from './types';

export const BANGALORE_LOCALITIES: LocalityData[] = [
  {
    name: "Whitefield",
    avgBuyPricePerSqFt: 8500,
    avgMonthlyRent: 45000,
    trafficScore: 9,
    floodRiskScore: 3,
    amenitiesScore: 9,
    growthPotential: 12,
    topEmployers: ["SAP", "Oracle", "ITPL"]
  },
  {
    name: "Sarjapur Road",
    avgBuyPricePerSqFt: 7500,
    avgMonthlyRent: 38000,
    trafficScore: 8,
    floodRiskScore: 6,
    amenitiesScore: 7,
    growthPotential: 15,
    topEmployers: ["Wipro", "Cisco"]
  },
  {
    name: "HSR Layout",
    avgBuyPricePerSqFt: 11000,
    avgMonthlyRent: 55000,
    trafficScore: 7,
    floodRiskScore: 2,
    amenitiesScore: 10,
    growthPotential: 8,
    topEmployers: ["Myntra", "Startups"]
  },
  {
    name: "Electronic City",
    avgBuyPricePerSqFt: 5500,
    avgMonthlyRent: 28000,
    trafficScore: 8,
    floodRiskScore: 2,
    amenitiesScore: 6,
    growthPotential: 10,
    topEmployers: ["Infosys", "TCS"]
  },
  {
    name: "Indiranagar",
    avgBuyPricePerSqFt: 18000,
    avgMonthlyRent: 75000,
    trafficScore: 8,
    floodRiskScore: 1,
    amenitiesScore: 10,
    growthPotential: 5,
    topEmployers: ["Swiggy", "Lifestyle Brands"]
  },
  {
    name: "Bellandur",
    avgBuyPricePerSqFt: 9000,
    avgMonthlyRent: 50000,
    trafficScore: 10,
    floodRiskScore: 8,
    amenitiesScore: 8,
    growthPotential: 11,
    topEmployers: ["Ecospace", "Intel"]
  },
  {
    name: "Koramangala",
    avgBuyPricePerSqFt: 14000,
    avgMonthlyRent: 60000,
    trafficScore: 7,
    floodRiskScore: 3,
    amenitiesScore: 10,
    growthPotential: 6,
    topEmployers: ["Flipkart"]
  },
  {
    name: "Manyata Tech Park Area",
    avgBuyPricePerSqFt: 7000,
    avgMonthlyRent: 35000,
    trafficScore: 8,
    floodRiskScore: 4,
    amenitiesScore: 7,
    growthPotential: 14,
    topEmployers: ["Cognizant", "Nvidia"]
  },
  {
    name: "Brookefield",
    avgBuyPricePerSqFt: 8000,
    avgMonthlyRent: 40000,
    trafficScore: 9,
    floodRiskScore: 4,
    amenitiesScore: 8,
    growthPotential: 9,
    topEmployers: ["IBM", "Amazon"]
  }
];

export const INTEREST_RATE = 8.5; // Annual %
export const LOAN_TENURE_YEARS = 20;
export const PROPERTY_TAX_PCT = 0.5;
export const MAINTENANCE_SQFT = 3; // Rs per sqft per month

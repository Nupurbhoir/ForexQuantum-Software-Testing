export interface ExchangeRate {
  id: string;
  baseCurrency: string;
  targetCurrency: string;
  rate: number;
  timestamp: Date;
  source: string;
}

export interface Prediction {
  id: string;
  baseCurrency: string;
  targetCurrency: string;
  predictedRate: number;
  confidenceScore: number;
  predictionDate: Date;
  algorithmUsed: string;
}

export interface RateCache {
  currencyPair: string;
  currentRate: number;
  lastUpdated: Date;
  dailyChange: number;
  weeklyChange: number;
}

export interface CurrencyInfo {
  code: string;
  name: string;
  symbol: string;
  flag: string;
}

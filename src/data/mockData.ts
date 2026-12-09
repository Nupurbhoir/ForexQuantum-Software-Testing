import { ExchangeRate, RateCache, CurrencyInfo } from '../types/currency';

export const currencies: CurrencyInfo[] = [
  { code: 'USD', name: 'US Dollar', symbol: '$', flag: '🇺🇸' },
  { code: 'EUR', name: 'Euro', symbol: '€', flag: '🇪🇺' },
  { code: 'GBP', name: 'British Pound', symbol: '£', flag: '🇬🇧' },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥', flag: '🇯🇵' },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', flag: '🇦🇺' },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$', flag: '🇨🇦' },
  { code: 'CHF', name: 'Swiss Franc', symbol: 'Fr', flag: '🇨🇭' },
  { code: 'CNY', name: 'Chinese Yuan', symbol: '¥', flag: '🇨🇳' },
  { code: 'INR', name: 'Indian Rupee', symbol: '₹', flag: '🇮🇳' },
  { code: 'MXN', name: 'Mexican Peso', symbol: '$', flag: '🇲🇽' }
];

function generateHistoricalRates(
  base: string,
  target: string,
  baseRate: number,
  days: number = 30
): ExchangeRate[] {
  const rates: ExchangeRate[] = [];
  const now = new Date();

  for (let i = days; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);

    const variation = (Math.random() - 0.5) * 0.04;
    const trendFactor = (days - i) / days * 0.02;
    const rate = baseRate * (1 + variation + trendFactor);

    rates.push({
      id: crypto.randomUUID(),
      baseCurrency: base,
      targetCurrency: target,
      rate: parseFloat(rate.toFixed(6)),
      timestamp: date,
      source: 'historical'
    });
  }

  return rates;
}

export const historicalRates: ExchangeRate[] = [
  ...generateHistoricalRates('USD', 'EUR', 0.93, 30),
  ...generateHistoricalRates('USD', 'GBP', 0.80, 30),
  ...generateHistoricalRates('USD', 'JPY', 150.25, 30),
  ...generateHistoricalRates('USD', 'AUD', 1.55, 30),
  ...generateHistoricalRates('USD', 'CAD', 1.36, 30),
  ...generateHistoricalRates('USD', 'CHF', 0.88, 30),
  ...generateHistoricalRates('USD', 'CNY', 7.25, 30),
  ...generateHistoricalRates('USD', 'INR', 83.15, 30),
  ...generateHistoricalRates('USD', 'MXN', 17.05, 30),
  ...generateHistoricalRates('EUR', 'GBP', 0.86, 30),
  ...generateHistoricalRates('EUR', 'JPY', 161.56, 30),
  ...generateHistoricalRates('GBP', 'JPY', 187.81, 30)
];

export const rateCache: RateCache[] = [
  {
    currencyPair: 'USD_EUR',
    currentRate: 0.93,
    lastUpdated: new Date(),
    dailyChange: 1.09,
    weeklyChange: 0.87
  },
  {
    currencyPair: 'USD_GBP',
    currentRate: 0.80,
    lastUpdated: new Date(),
    dailyChange: 1.27,
    weeklyChange: 1.27
  },
  {
    currencyPair: 'USD_JPY',
    currentRate: 150.25,
    lastUpdated: new Date(),
    dailyChange: 0.23,
    weeklyChange: 0.50
  },
  {
    currencyPair: 'USD_AUD',
    currentRate: 1.55,
    lastUpdated: new Date(),
    dailyChange: -0.45,
    weeklyChange: 0.12
  },
  {
    currencyPair: 'USD_CAD',
    currentRate: 1.36,
    lastUpdated: new Date(),
    dailyChange: 0.18,
    weeklyChange: -0.33
  },
  {
    currencyPair: 'USD_CHF',
    currentRate: 0.88,
    lastUpdated: new Date(),
    dailyChange: -0.22,
    weeklyChange: 0.45
  },
  {
    currencyPair: 'USD_CNY',
    currentRate: 7.25,
    lastUpdated: new Date(),
    dailyChange: 0.08,
    weeklyChange: 0.28
  },
  {
    currencyPair: 'USD_INR',
    currentRate: 83.15,
    lastUpdated: new Date(),
    dailyChange: -0.12,
    weeklyChange: -0.56
  },
  {
    currencyPair: 'USD_MXN',
    currentRate: 17.05,
    lastUpdated: new Date(),
    dailyChange: 0.65,
    weeklyChange: 1.34
  },
  {
    currencyPair: 'EUR_GBP',
    currentRate: 0.86,
    lastUpdated: new Date(),
    dailyChange: 0.18,
    weeklyChange: 0.40
  },
  {
    currencyPair: 'EUR_JPY',
    currentRate: 161.56,
    lastUpdated: new Date(),
    dailyChange: -0.85,
    weeklyChange: -0.37
  },
  {
    currencyPair: 'GBP_JPY',
    currentRate: 187.81,
    lastUpdated: new Date(),
    dailyChange: -1.03,
    weeklyChange: -0.77
  }
];

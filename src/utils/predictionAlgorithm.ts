import { ExchangeRate, Prediction } from '../types/currency';

export class MovingAverageCalculator {
  static calculate(data: number[], period: number): number[] {
    const result: number[] = [];
    for (let i = 0; i < data.length; i++) {
      if (i < period - 1) {
        result.push(NaN);
      } else {
        const sum = data.slice(i - period + 1, i + 1).reduce((a, b) => a + b, 0);
        result.push(sum / period);
      }
    }
    return result;
  }
}

export class ExponentialMovingAverage {
  static calculate(data: number[], period: number): number[] {
    const multiplier = 2 / (period + 1);
    const result: number[] = [];

    for (let i = 0; i < data.length; i++) {
      if (i === 0) {
        result.push(data[i]);
      } else {
        const ema = (data[i] - result[i - 1]) * multiplier + result[i - 1];
        result.push(ema);
      }
    }
    return result;
  }
}

export class LinearRegressionPredictor {
  static predict(data: number[], periods: number = 1): number {
    const n = data.length;
    let sumX = 0, sumY = 0, sumXY = 0, sumXX = 0;

    for (let i = 0; i < n; i++) {
      sumX += i;
      sumY += data[i];
      sumXY += i * data[i];
      sumXX += i * i;
    }

    const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
    const intercept = (sumY - slope * sumX) / n;

    return slope * (n + periods - 1) + intercept;
  }
}

export class TimeSeriesPredictor {
  private rates: ExchangeRate[];

  constructor(rates: ExchangeRate[]) {
    this.rates = rates.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
  }

  predictNextRate(baseCurrency: string, targetCurrency: string): Prediction {
    const filtered = this.rates.filter(
      r => r.baseCurrency === baseCurrency && r.targetCurrency === targetCurrency
    );

    if (filtered.length < 7) {
      throw new Error('Insufficient data for prediction');
    }

    const rateValues = filtered.map(r => r.rate);

    const sma = MovingAverageCalculator.calculate(rateValues, 7);
    const ema = ExponentialMovingAverage.calculate(rateValues, 7);
    const linearPrediction = LinearRegressionPredictor.predict(rateValues);

    const lastSMA = sma[sma.length - 1];
    const lastEMA = ema[ema.length - 1];

    const weights = { linear: 0.4, sma: 0.3, ema: 0.3 };
    const predictedRate =
      linearPrediction * weights.linear +
      lastSMA * weights.sma +
      lastEMA * weights.ema;

    const volatility = this.calculateVolatility(rateValues);
    const trend = this.calculateTrend(rateValues);
    const confidenceScore = this.calculateConfidence(volatility, trend, filtered.length);

    return {
      id: crypto.randomUUID(),
      baseCurrency,
      targetCurrency,
      predictedRate,
      confidenceScore,
      predictionDate: new Date(Date.now() + 24 * 60 * 60 * 1000),
      algorithmUsed: 'Hybrid (Linear Regression + SMA + EMA)'
    };
  }

  private calculateVolatility(data: number[]): number {
    const mean = data.reduce((a, b) => a + b, 0) / data.length;
    const variance = data.reduce((sum, value) => sum + Math.pow(value - mean, 2), 0) / data.length;
    return Math.sqrt(variance);
  }

  private calculateTrend(data: number[]): number {
    if (data.length < 2) return 0;
    const firstHalf = data.slice(0, Math.floor(data.length / 2));
    const secondHalf = data.slice(Math.floor(data.length / 2));
    const firstAvg = firstHalf.reduce((a, b) => a + b, 0) / firstHalf.length;
    const secondAvg = secondHalf.reduce((a, b) => a + b, 0) / secondHalf.length;
    return (secondAvg - firstAvg) / firstAvg;
  }

  private calculateConfidence(volatility: number, trend: number, dataPoints: number): number {
    const volatilityScore = Math.max(0, 1 - volatility * 10);
    const trendScore = Math.max(0, 1 - Math.abs(trend) * 5);
    const dataScore = Math.min(1, dataPoints / 30);

    return Math.max(0.5, Math.min(0.99, (volatilityScore * 0.4 + trendScore * 0.3 + dataScore * 0.3)));
  }

  getHistoricalAnalysis(baseCurrency: string, targetCurrency: string) {
    const filtered = this.rates.filter(
      r => r.baseCurrency === baseCurrency && r.targetCurrency === targetCurrency
    );

    const rateValues = filtered.map(r => r.rate);
    const timestamps = filtered.map(r => r.timestamp);

    return {
      rates: filtered,
      sma7: MovingAverageCalculator.calculate(rateValues, 7),
      ema7: ExponentialMovingAverage.calculate(rateValues, 7),
      timestamps,
      min: Math.min(...rateValues),
      max: Math.max(...rateValues),
      average: rateValues.reduce((a, b) => a + b, 0) / rateValues.length,
      volatility: this.calculateVolatility(rateValues),
      trend: this.calculateTrend(rateValues)
    };
  }
}

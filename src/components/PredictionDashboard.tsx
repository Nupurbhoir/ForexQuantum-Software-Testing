import { useState, useMemo } from 'react';
import { Brain, TrendingUp, Target, BarChart3 } from 'lucide-react';
import { historicalRates, currencies } from '../data/mockData';
import { TimeSeriesPredictor } from '../utils/predictionAlgorithm';

export default function PredictionDashboard() {
  const [selectedBase, setSelectedBase] = useState('USD');
  const [selectedTarget, setSelectedTarget] = useState('EUR');

  const prediction = useMemo(() => {
    try {
      const predictor = new TimeSeriesPredictor(historicalRates);
      return predictor.predictNextRate(selectedBase, selectedTarget);
    } catch (error) {
      return null;
    }
  }, [selectedBase, selectedTarget]);

  const analysis = useMemo(() => {
    try {
      const predictor = new TimeSeriesPredictor(historicalRates);
      return predictor.getHistoricalAnalysis(selectedBase, selectedTarget);
    } catch (error) {
      return null;
    }
  }, [selectedBase, selectedTarget]);

  const currentRate = useMemo(() => {
    const latest = historicalRates
      .filter(r => r.baseCurrency === selectedBase && r.targetCurrency === selectedTarget)
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())[0];
    return latest?.rate || 0;
  }, [selectedBase, selectedTarget]);

  const predictedChange = prediction
    ? ((prediction.predictedRate - currentRate) / currentRate) * 100
    : 0;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 transform hover:shadow-xl transition-all duration-300">
      <div className="flex items-center space-x-3 mb-6">
        <div className="bg-gradient-to-br from-[#0071eb] to-[#0631a7] p-3 rounded-lg">
          <Brain className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900">AI Prediction Analysis</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Base Currency</label>
          <select
            value={selectedBase}
            onChange={(e) => setSelectedBase(e.target.value)}
            className="w-full px-4 py-3 text-lg font-medium border border-gray-300 rounded-lg appearance-none cursor-pointer focus:ring-2 focus:ring-[#0071eb] focus:border-transparent outline-none transition-all duration-200"
          >
            {currencies.map(currency => (
              <option key={currency.code} value={currency.code}>
                {currency.flag} {currency.code} - {currency.name}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Target Currency</label>
          <select
            value={selectedTarget}
            onChange={(e) => setSelectedTarget(e.target.value)}
            className="w-full px-4 py-3 text-lg font-medium border border-gray-300 rounded-lg appearance-none cursor-pointer focus:ring-2 focus:ring-[#0071eb] focus:border-transparent outline-none transition-all duration-200"
          >
            {currencies.map(currency => (
              <option key={currency.code} value={currency.code}>
                {currency.flag} {currency.code} - {currency.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {prediction && analysis && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-[#0071eb]/10 to-[#0631a7]/10 rounded-xl p-6 border border-[#0071eb]/20 transform hover:scale-105 transition-all duration-300">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-gray-600">Current Rate</span>
                <Target className="w-5 h-5 text-[#0071eb]" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">
                {currentRate.toFixed(6)}
              </div>
              <div className="text-xs text-gray-500">Live Market Rate</div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200 transform hover:scale-105 transition-all duration-300">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-gray-600">Predicted Rate (24h)</span>
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">
                {prediction.predictedRate.toFixed(6)}
              </div>
              <div className={`text-sm font-medium ${predictedChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {predictedChange >= 0 ? '+' : ''}{predictedChange.toFixed(2)}% change
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
            <div className="flex items-center space-x-2 mb-4">
              <BarChart3 className="w-5 h-5 text-[#0071eb]" />
              <h3 className="text-lg font-bold text-gray-900">Confidence Metrics</h3>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Prediction Confidence</span>
                  <span className="text-sm font-bold text-[#0071eb]">
                    {(prediction.confidenceScore * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#0071eb] to-[#0631a7] rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${prediction.confidenceScore * 100}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4 border border-gray-200">
                  <div className="text-xs text-gray-500 mb-1">Volatility</div>
                  <div className="text-lg font-bold text-gray-900">
                    {(analysis.volatility * 100).toFixed(3)}%
                  </div>
                </div>
                <div className="bg-white rounded-lg p-4 border border-gray-200">
                  <div className="text-xs text-gray-500 mb-1">Trend</div>
                  <div className={`text-lg font-bold ${analysis.trend >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {analysis.trend >= 0 ? '↑' : '↓'} {(Math.abs(analysis.trend) * 100).toFixed(2)}%
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-gray-50 to-white rounded-xl p-6 border border-gray-200">
            <h3 className="text-sm font-bold text-gray-900 mb-3">Algorithm Details</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center justify-between">
                <span>Model:</span>
                <span className="font-medium text-gray-900">{prediction.algorithmUsed}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Data Points:</span>
                <span className="font-medium text-gray-900">{analysis.rates.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Prediction Date:</span>
                <span className="font-medium text-gray-900">
                  {new Date(prediction.predictionDate).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <p className="text-sm text-blue-900">
              <span className="font-semibold">Note:</span> Predictions are generated using hybrid algorithms
              combining Linear Regression, Simple Moving Average (SMA), and Exponential Moving Average (EMA).
              Historical data analysis spans 30 days with real-time confidence scoring.
            </p>
          </div>
        </div>
      )}

      {!prediction && (
        <div className="text-center py-12">
          <p className="text-gray-500">Insufficient data for prediction. Please select different currency pairs.</p>
        </div>
      )}
    </div>
  );
}

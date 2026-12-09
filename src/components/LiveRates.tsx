import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';
import { rateCache } from '../data/mockData';

export default function LiveRates() {
  const [rates, setRates] = useState(rateCache);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setRates(prevRates =>
        prevRates.map(rate => ({
          ...rate,
          currentRate: rate.currentRate * (1 + (Math.random() - 0.5) * 0.002),
          dailyChange: rate.dailyChange + (Math.random() - 0.5) * 0.1,
          lastUpdated: new Date()
        }))
      );
      setTimeout(() => setIsAnimating(false), 500);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const featuredRates = rates.slice(0, 6);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 transform hover:shadow-xl transition-all duration-300">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-br from-[#0071eb] to-[#0631a7] p-3 rounded-lg">
            <Activity className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900">Live Exchange Rates</h2>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-gray-500">Live</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {featuredRates.map((rate, index) => {
          const [base, target] = rate.currencyPair.split('_');
          const isPositive = rate.dailyChange >= 0;

          return (
            <div
              key={rate.currencyPair}
              className={`bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 border border-gray-200 hover:border-[#0071eb] transform hover:scale-105 transition-all duration-300 ${isAnimating ? 'ring-2 ring-[#0071eb] ring-opacity-50' : ''}`}
              style={{
                animationDelay: `${index * 100}ms`
              }}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="text-lg font-bold text-gray-900">
                  {base}/{target}
                </div>
                <div className={`flex items-center space-x-1 px-2 py-1 rounded-full ${isPositive ? 'bg-green-100' : 'bg-red-100'}`}>
                  {isPositive ? (
                    <TrendingUp className="w-3 h-3 text-green-600" />
                  ) : (
                    <TrendingDown className="w-3 h-3 text-red-600" />
                  )}
                  <span className={`text-xs font-semibold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                    {isPositive ? '+' : ''}{rate.dailyChange.toFixed(2)}%
                  </span>
                </div>
              </div>

              <div className="text-3xl font-bold text-gray-900 mb-2">
                {rate.currentRate.toFixed(rate.currentRate > 10 ? 2 : 6)}
              </div>

              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>24h Change</span>
                <span className={`font-medium ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                  {isPositive ? '+' : ''}{rate.dailyChange.toFixed(2)}%
                </span>
              </div>

              <div className="mt-3 pt-3 border-t border-gray-200">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">7d Change</span>
                  <span className={`font-medium ${rate.weeklyChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {rate.weeklyChange >= 0 ? '+' : ''}{rate.weeklyChange.toFixed(2)}%
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200">
        <p className="text-sm text-gray-500 text-center">
          Rates update every 5 seconds • Last updated: {new Date().toLocaleTimeString()}
        </p>
      </div>
    </div>
  );
}

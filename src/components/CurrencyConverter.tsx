import { useState, useEffect } from 'react';
import { ArrowLeftRight, TrendingUp, TrendingDown } from 'lucide-react';
import { currencies, rateCache } from '../data/mockData';

export default function CurrencyConverter() {
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  const [amount, setAmount] = useState('1000');
  const [convertedAmount, setConvertedAmount] = useState(0);
  const [rate, setRate] = useState(0);
  const [dailyChange, setDailyChange] = useState(0);

  useEffect(() => {
    const pair = `${fromCurrency}_${toCurrency}`;
    const cacheEntry = rateCache.find(c => c.currencyPair === pair);

    if (cacheEntry) {
      setRate(cacheEntry.currentRate);
      setDailyChange(cacheEntry.dailyChange);
      setConvertedAmount(parseFloat(amount) * cacheEntry.currentRate);
    } else {
      const reversePair = `${toCurrency}_${fromCurrency}`;
      const reverseCacheEntry = rateCache.find(c => c.currencyPair === reversePair);

      if (reverseCacheEntry) {
        const reverseRate = 1 / reverseCacheEntry.currentRate;
        setRate(reverseRate);
        setDailyChange(-reverseCacheEntry.dailyChange);
        setConvertedAmount(parseFloat(amount) * reverseRate);
      }
    }
  }, [fromCurrency, toCurrency, amount]);

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const fromCurrencyInfo = currencies.find(c => c.code === fromCurrency);
  const toCurrencyInfo = currencies.find(c => c.code === toCurrency);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 transform hover:shadow-xl transition-all duration-300">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">Currency Converter</h2>

      <div className="space-y-6">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Amount</label>
          <div className="relative">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full px-4 py-4 text-2xl font-semibold border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0071eb] focus:border-transparent outline-none transition-all duration-200"
              placeholder="1,000"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr,auto,1fr] gap-4 items-end">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">From</label>
            <div className="relative">
              <select
                value={fromCurrency}
                onChange={(e) => setFromCurrency(e.target.value)}
                className="w-full px-4 py-4 text-lg font-medium border border-gray-300 rounded-lg appearance-none cursor-pointer focus:ring-2 focus:ring-[#0071eb] focus:border-transparent outline-none transition-all duration-200"
              >
                {currencies.map(currency => (
                  <option key={currency.code} value={currency.code}>
                    {currency.flag} {currency.code} - {currency.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            onClick={swapCurrencies}
            className="mb-2 p-3 bg-[#0071eb] hover:bg-[#0631a7] text-white rounded-lg transition-all duration-200 transform hover:scale-110"
          >
            <ArrowLeftRight className="w-5 h-5" />
          </button>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">To</label>
            <div className="relative">
              <select
                value={toCurrency}
                onChange={(e) => setToCurrency(e.target.value)}
                className="w-full px-4 py-4 text-lg font-medium border border-gray-300 rounded-lg appearance-none cursor-pointer focus:ring-2 focus:ring-[#0071eb] focus:border-transparent outline-none transition-all duration-200"
              >
                {currencies.map(currency => (
                  <option key={currency.code} value={currency.code}>
                    {currency.flag} {currency.code} - {currency.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-[#0071eb]/10 to-[#0631a7]/10 rounded-xl p-6 border border-[#0071eb]/20">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">
              {amount} {fromCurrencyInfo?.code} =
            </span>
            <div className="flex items-center space-x-2">
              {dailyChange >= 0 ? (
                <TrendingUp className="w-4 h-4 text-green-600" />
              ) : (
                <TrendingDown className="w-4 h-4 text-red-600" />
              )}
              <span className={`text-sm font-medium ${dailyChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {dailyChange >= 0 ? '+' : ''}{dailyChange.toFixed(2)}%
              </span>
            </div>
          </div>
          <div className="text-4xl font-bold text-gray-900 mb-1">
            {convertedAmount.toFixed(2)} {toCurrencyInfo?.symbol}
          </div>
          <div className="text-sm text-gray-600">
            1 {fromCurrencyInfo?.code} = {rate.toFixed(6)} {toCurrencyInfo?.code}
          </div>
        </div>
      </div>
    </div>
  );
}

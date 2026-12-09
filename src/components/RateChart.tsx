import { useState, useEffect, useMemo } from 'react';
import { historicalRates } from '../data/mockData';
import { TimeSeriesPredictor } from '../utils/predictionAlgorithm';

interface RateChartProps {
  baseCurrency: string;
  targetCurrency: string;
}

export default function RateChart({ baseCurrency, targetCurrency }: RateChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const chartData = useMemo(() => {
    const filtered = historicalRates.filter(
      r => r.baseCurrency === baseCurrency && r.targetCurrency === targetCurrency
    );

    const last30Days = filtered.slice(-30);
    const rates = last30Days.map(r => r.rate);
    const labels = last30Days.map(r => {
      const date = new Date(r.timestamp);
      return `${date.getMonth() + 1}/${date.getDate()}`;
    });

    const min = Math.min(...rates) * 0.995;
    const max = Math.max(...rates) * 1.005;

    return { rates, labels, min, max };
  }, [baseCurrency, targetCurrency]);

  const normalizeValue = (value: number): number => {
    const { min, max } = chartData;
    return ((value - min) / (max - min)) * 100;
  };

  const points = chartData.rates.map((rate, index) => ({
    x: (index / (chartData.rates.length - 1)) * 100,
    y: 100 - normalizeValue(rate),
    rate
  }));

  const pathData = points.map((point, index) =>
    `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`
  ).join(' ');

  const areaPathData = `${pathData} L 100 100 L 0 100 Z`;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 transform hover:shadow-xl transition-all duration-300">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-gray-900">
          {baseCurrency}/{targetCurrency} Historical Rates
        </h3>
        <span className="text-sm text-gray-500">Last 30 Days</span>
      </div>

      <div className="relative h-80 bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 border border-gray-100">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="w-full h-full"
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <defs>
            <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0071eb" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#0071eb" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0071eb" />
              <stop offset="100%" stopColor="#0631a7" />
            </linearGradient>
          </defs>

          <path
            d={areaPathData}
            fill="url(#areaGradient)"
            className="transition-all duration-700 ease-out"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(10px)'
            }}
          />

          <path
            d={pathData}
            fill="none"
            stroke="url(#lineGradient)"
            strokeWidth="0.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-all duration-700 ease-out"
            style={{
              strokeDasharray: isVisible ? 'none' : '200',
              strokeDashoffset: isVisible ? '0' : '200'
            }}
          />

          {points.map((point, index) => (
            <g key={index}>
              <circle
                cx={point.x}
                cy={point.y}
                r={hoveredIndex === index ? 1.2 : 0.6}
                fill="#0071eb"
                className="transition-all duration-200 cursor-pointer"
                onMouseEnter={() => setHoveredIndex(index)}
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: `scale(${isVisible ? 1 : 0})`,
                  transitionDelay: `${index * 20}ms`
                }}
              />
            </g>
          ))}
        </svg>

        {hoveredIndex !== null && (
          <div
            className="absolute bg-gray-900 text-white px-3 py-2 rounded-lg text-sm font-medium shadow-lg pointer-events-none transition-all duration-200"
            style={{
              left: `${points[hoveredIndex].x}%`,
              top: `${points[hoveredIndex].y}%`,
              transform: 'translate(-50%, -120%)'
            }}
          >
            <div className="font-semibold">{chartData.rates[hoveredIndex].toFixed(6)}</div>
            <div className="text-xs text-gray-300">{chartData.labels[hoveredIndex]}</div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-3 gap-4 mt-6">
        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
          <div className="text-xs text-gray-500 mb-1">Low</div>
          <div className="text-lg font-bold text-gray-900">{chartData.min.toFixed(6)}</div>
        </div>
        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
          <div className="text-xs text-gray-500 mb-1">High</div>
          <div className="text-lg font-bold text-gray-900">{chartData.max.toFixed(6)}</div>
        </div>
        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
          <div className="text-xs text-gray-500 mb-1">Average</div>
          <div className="text-lg font-bold text-gray-900">
            {(chartData.rates.reduce((a, b) => a + b, 0) / chartData.rates.length).toFixed(6)}
          </div>
        </div>
      </div>
    </div>
  );
}

import { useMemo } from 'react';
import Header from './components/Header';
import AuthModal from './components/AuthModal';
import Hero from './components/Hero';
import CurrencyConverter from './components/CurrencyConverter';
import LiveRates from './components/LiveRates';
import RateChart from './components/RateChart';
import PredictionDashboard from './components/PredictionDashboard';
import TransactionHistory from './components/TransactionHistory';

function App() {
  const chartBase = useMemo(() => 'USD', []);
  const chartTarget = useMemo(() => 'EUR', []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <AuthModal />
      <Hero />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <section id="converter" className="animate-slide-up">
          <CurrencyConverter />
        </section>

        <section id="rates" className="animate-slide-up" style={{ animationDelay: '100ms' }}>
          <LiveRates />
        </section>

        <section id="predictions" className="animate-slide-up" style={{ animationDelay: '200ms' }}>
          <PredictionDashboard />
        </section>

        <section id="charts" className="animate-slide-up" style={{ animationDelay: '300ms' }}>
          <RateChart baseCurrency={chartBase} targetCurrency={chartTarget} />
        </section>

        <section id="transactions" className="animate-slide-up" style={{ animationDelay: '400ms' }}>
          <TransactionHistory />
        </section>
      </main>

      <footer className="bg-white border-t border-gray-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">ForexQuantum</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Advanced currency exchange rate predictions powered by AI and machine learning algorithms.
                Real-time data analysis with industry-leading accuracy.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Features</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>Real-time Exchange Rates</li>
                <li>AI-Powered Predictions</li>
                <li>Historical Data Analysis</li>
                <li>Advanced Charting Tools</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Technology</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>Linear Regression Analysis</li>
                <li>Moving Average Algorithms</li>
                <li>Time Series Prediction</li>
                <li>Confidence Score Metrics</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-200 mt-8 pt-8 text-center">
            <p className="text-sm text-gray-500">
              © 2025 ForexQuantum. All rights reserved. Rates are for informational purposes only.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

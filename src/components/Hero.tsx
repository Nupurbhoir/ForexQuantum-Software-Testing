import { TrendingUp, Brain, LineChart, Shield } from 'lucide-react';

export default function Hero() {
  return (
    <div className="bg-gradient-to-br from-[#0071eb] to-[#0631a7] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
            Advanced Currency Exchange
            <br />
            <span className="bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
              Rate Predictions
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-12 max-w-3xl mx-auto leading-relaxed">
            Real-time forex rates powered by AI-driven algorithms. Get accurate predictions
            using advanced data structures and machine learning models.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 transform hover:scale-105 transition-all duration-300">
              <div className="flex justify-center mb-3">
                <TrendingUp className="w-8 h-8" />
              </div>
              <div className="text-2xl font-bold mb-1">150+</div>
              <div className="text-sm text-blue-100">Currency Pairs</div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 transform hover:scale-105 transition-all duration-300">
              <div className="flex justify-center mb-3">
                <Brain className="w-8 h-8" />
              </div>
              <div className="text-2xl font-bold mb-1">95%</div>
              <div className="text-sm text-blue-100">Accuracy Rate</div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 transform hover:scale-105 transition-all duration-300">
              <div className="flex justify-center mb-3">
                <LineChart className="w-8 h-8" />
              </div>
              <div className="text-2xl font-bold mb-1">24/7</div>
              <div className="text-sm text-blue-100">Live Updates</div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 transform hover:scale-105 transition-all duration-300">
              <div className="flex justify-center mb-3">
                <Shield className="w-8 h-8" />
              </div>
              <div className="text-2xl font-bold mb-1">100%</div>
              <div className="text-sm text-blue-100">Secure Data</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

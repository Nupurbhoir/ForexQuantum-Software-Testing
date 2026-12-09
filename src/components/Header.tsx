import { TrendingUp, LogOut, User } from 'lucide-react';
import { useAuth } from '../auth/AuthContext';

export default function Header() {
  const { user, openAuth, signOut } = useAuth();
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <div className="bg-gradient-to-br from-[#0071eb] to-[#0631a7] p-2 rounded-lg">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-[#0071eb] to-[#0631a7] bg-clip-text text-transparent">
              ForexQuantum
            </span>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a href="#converter" className="text-gray-700 hover:text-[#0071eb] transition-colors duration-200 font-medium">
              Converter
            </a>
            <a href="#analysis" className="text-gray-700 hover:text-[#0071eb] transition-colors duration-200 font-medium">
              Analysis
            </a>
            <a href="#predictions" className="text-gray-700 hover:text-[#0071eb] transition-colors duration-200 font-medium">
              Predictions
            </a>
            <a href="#charts" className="text-gray-700 hover:text-[#0071eb] transition-colors duration-200 font-medium">
              Charts
            </a>
            <a href="#transactions" className="text-gray-700 hover:text-[#0071eb] transition-colors duration-200 font-medium">
              Transactions
            </a>
          </nav>

          <div className="flex items-center space-x-3">
            {!user ? (
              <>
                <button
                  onClick={() => openAuth('signin')}
                  className="hidden sm:inline-flex px-4 py-2 text-sm font-medium text-[#0631a7] hover:text-[#0071eb] transition-colors"
                >
                  Sign In
                </button>
                <button
                  onClick={() => openAuth('signup')}
                  className="inline-flex items-center rounded-md bg-gradient-to-r from-[#0071eb] to-[#0631a7] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:opacity-90"
                >
                  Create account
                </button>
              </>
            ) : (
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2 rounded-md border border-gray-200 px-3 py-1.5">
                  <User className="w-4 h-4 text-gray-600" />
                  <span className="text-sm font-medium text-gray-800">{user.name}</span>
                </div>
                <button
                  onClick={signOut}
                  className="inline-flex items-center space-x-2 rounded-md border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                  title="Sign out"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">Sign Out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

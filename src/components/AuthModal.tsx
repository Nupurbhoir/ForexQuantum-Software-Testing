import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { useAuth } from '../auth/AuthContext';

export default function AuthModal() {
  const { authView, closeAuth, signIn, signUp, signInWithGoogle, error, clearError } = useAuth();
  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>('signin');
  const [loading, setLoading] = useState(false);

  // form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (authView) setActiveTab(authView);
    if (!authView) {
      setName('');
      setEmail('');
      setPassword('');
      clearError();
    }
  }, [authView, clearError]);

  if (!authView) return null;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (activeTab === 'signin') {
        await signIn(email.trim(), password);
      } else {
        await signUp(name.trim(), email.trim(), password);
      }
    } catch {
      // error state is already set in context
    } finally {
      setLoading(false);
    }
  };

  const disabled = loading || (!email || !password || (activeTab === 'signup' && !name));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md rounded-xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b px-5 py-4">
          <div className="flex space-x-4">
            <button
              className={`text-sm font-medium pb-1 border-b-2 transition-colors ${
                activeTab === 'signin' ? 'border-[#0071eb] text-[#0631a7]' : 'border-transparent text-gray-500'
              }`}
              onClick={() => setActiveTab('signin')}
            >
              Sign In
            </button>
            <button
              className={`text-sm font-medium pb-1 border-b-2 transition-colors ${
                activeTab === 'signup' ? 'border-[#0071eb] text-[#0631a7]' : 'border-transparent text-gray-500'
              }`}
              onClick={() => setActiveTab('signup')}
            >
              Sign Up
            </button>
          </div>

          <button onClick={closeAuth} className="rounded-md p-1 hover:bg-gray-100">
            <X className="h-5 w-5 text-gray-600" />
          </button>
        </div>

        <div className="px-5 pt-5 space-y-3">
          <button
            onClick={() => signInWithGoogle()}
            className="w-full inline-flex items-center justify-center space-x-3 rounded-md border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="h-5 w-5">
              <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.6 32.4 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.7 1.1 7.8 2.9l5.7-5.7C34.6 6.3 29.6 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20c10 0 19-7.3 19-20 0-1.2-.1-2.3-.4-3.5z"/>
              <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 16.1 18.9 14 24 14c3 0 5.7 1.1 7.8 2.9l5.7-5.7C34.6 6.3 29.6 4 24 4 16.1 4 9.2 8.4 6.3 14.7z"/>
              <path fill="#4CAF50" d="M24 44c5.2 0 10-2 13.6-5.2l-6.3-5.3C29.2 36 26.8 37 24 37c-5.1 0-9.4-3.3-10.9-7.9l-6.6 5.1C9.3 39.6 16.1 44 24 44z"/>
              <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-1.1 3.4-3.5 6.1-6.7 7.5l6.3 5.3C37.4 43.1 44 38 44 24c0-1.2-.1-2.3-.4-3.5z"/>
            </svg>
            <span>Continue with Google</span>
          </button>

          <div className="flex items-center space-x-3">
            <div className="h-px flex-1 bg-gray-200" />
            <span className="text-xs text-gray-400">or</span>
            <div className="h-px flex-1 bg-gray-200" />
          </div>
        </div>

        <form onSubmit={onSubmit} className="px-5 pb-5 pt-2 space-y-4">
          {activeTab === 'signup' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-[#0071eb] focus:outline-none"
                placeholder="Your name"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-[#0071eb] focus:outline-none"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-[#0071eb] focus:outline-none"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <div className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700 border border-red-200">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={disabled}
            className={`w-full rounded-md bg-gradient-to-r from-[#0071eb] to-[#0631a7] py-2.5 text-white font-medium shadow-sm transition-opacity ${
              disabled ? 'opacity-60 cursor-not-allowed' : 'hover:opacity-90'
            }`}
          >
            {loading ? 'Please wait…' : activeTab === 'signin' ? 'Sign In' : 'Create Account'}
          </button>

          <p className="text-xs text-gray-500 text-center">
            Demo only. Credentials are stored locally in your browser.
          </p>
        </form>
      </div>
    </div>
  );
}

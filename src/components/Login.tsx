import React, { useState } from 'react';
import { Lock, User, AlertCircle } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Hardcoded credentials for prototype
    if (username === 'admin' && password === 'admin123') {
      onLogin();
    } else {
      setError('Invalid username or password');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#083b37] relative overflow-hidden font-sans">
      {/* Background decorations */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-teal-800 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-cyan-900 rounded-full blur-3xl opacity-30"></div>

      <div className="relative z-10 bg-white p-8 rounded-xl shadow-2xl w-full max-w-md border-t-4 border-cyan-400">
        
        <div className="text-center mb-8">
          <div className="mx-auto w-16 h-16 rounded-full border-[3px] border-cyan-400 bg-white flex items-center justify-center shadow-md mb-4 p-0.5 overflow-hidden">
            <img src="https://drive.google.com/uc?export=view&id=1b0H7Bbl5imKQiAGsB1CYtg33qvkXWBxJ" alt="Logo" className="w-full h-full object-cover rounded-full" />
          </div>
          <h1 className="text-2xl font-black text-slate-800 uppercase tracking-widest">Z ONLINE</h1>
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-1">Billing Management System</p>
        </div>

        {error && (
          <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-3 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
            <p className="text-xs text-red-700 font-semibold">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Username
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-md bg-slate-50 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-shadow font-semibold"
                placeholder="Enter username (admin)"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-md bg-slate-50 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-shadow font-semibold"
                placeholder="Enter password (admin123)"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#083b37] hover:bg-teal-900 text-yellow-400 font-black uppercase tracking-wider text-xs py-3.5 rounded-md transition-colors shadow-md mt-6 flex items-center justify-center gap-2"
          >
            <Lock className="w-4 h-4" />
            Sign In to Dashboard
          </button>
        </form>

        <div className="mt-8 text-center border-t border-gray-100 pt-6">
          <p className="text-[10px] text-gray-400 font-semibold">
            &copy; {new Date().getFullYear()} Z ONLINE. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

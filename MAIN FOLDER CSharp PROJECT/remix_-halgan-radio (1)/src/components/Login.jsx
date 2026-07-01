import React, { useState } from 'react';
import { ShieldAlert, ArrowLeft, Mail, Lock, LogIn, Sparkles, User, ShieldCheck } from 'lucide-react';

export default function Login({ onBack, onLoginSuccess, users = [] }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    setTimeout(() => {
      // Find user in the local/fetched user list
      const matchedUser = users.find(
        u => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
      );

      if (matchedUser) {
        onLoginSuccess(matchedUser);
      } else {
        setError('Invalid email or password. Please try again.');
      }
      setIsLoading(false);
    }, 600);
  };

  const handleQuickLogin = (presetEmail, presetPassword) => {
    setEmail(presetEmail);
    setPassword(presetPassword);
    setError('');
    
    setIsLoading(true);
    setTimeout(() => {
      const matchedUser = users.find(
        u => u.email.toLowerCase() === presetEmail.toLowerCase() && u.password === presetPassword
      );
      if (matchedUser) {
        onLoginSuccess(matchedUser);
      } else {
        setError(`Quick login account '${presetEmail}' was not found in your live SQL Server database. Please make sure to register this user first via the signup or add them to your database.`);
      }
      setIsLoading(false);
    }, 400);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-between py-12 px-6" id="login-page">
      {/* Back button */}
      <div className="max-w-md mx-auto w-full mb-4">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-amber-400 transition-colors group cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Welcome Page
        </button>
      </div>

      {/* Login Card */}
      <div className="max-w-md mx-auto w-full bg-slate-900 border border-slate-800/80 rounded-2xl shadow-2xl p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-xl flex items-center justify-center mx-auto mb-2">
            <LogIn className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Portal Sign In</h2>
          <p className="text-xs text-slate-400">Access the Halgan Radio Station Management Panel</p>
        </div>

        {error && (
          <div className="bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs p-3.5 rounded-lg flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-300 block">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. ahmed@gmail.com"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/20 transition-all"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-300 block">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/20 transition-all"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-amber-500 hover:bg-amber-600 disabled:bg-amber-500/40 text-slate-950 font-bold rounded-lg transition-all shadow-lg shadow-amber-500/10 flex items-center justify-center gap-2 text-sm mt-6 cursor-pointer"
          >
            {isLoading ? (
              <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <LogIn className="w-4 h-4" />
                <span>Verify Credentials</span>
              </>
            )}
          </button>
        </form>

        {/* Quick evaluation accounts */}
        <div className="pt-6 border-t border-slate-800/80 space-y-3">
          <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 block text-center">
            Quick Access Demo Logins
          </span>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => handleQuickLogin('ahmed@gmail.com', '123')}
              className="p-3 bg-slate-950 hover:bg-slate-800 border border-slate-800/60 rounded-xl text-left transition-all group flex flex-col justify-between"
            >
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Admin Role</span>
              </div>
              <span className="text-[10px] text-slate-400 mt-1 block truncate">ahmed@gmail.com</span>
              <span className="text-[10px] text-slate-600 font-mono">pass: 123</span>
            </button>

            <button
              onClick={() => handleQuickLogin('fatima@gmail.com', '123')}
              className="p-3 bg-slate-950 hover:bg-slate-800 border border-slate-800/60 rounded-xl text-left transition-all group flex flex-col justify-between"
            >
              <div className="flex items-center gap-1.5 text-xs font-bold text-blue-400">
                <User className="w-3.5 h-3.5" />
                <span>Presenter</span>
              </div>
              <span className="text-[10px] text-slate-400 mt-1 block truncate">fatima@gmail.com</span>
              <span className="text-[10px] text-slate-600 font-mono">pass: 123</span>
            </button>
          </div>
        </div>
      </div>

      <footer className="text-center text-slate-600 text-[11px] mt-6">
        <p>Halgan Radio Secure Verification Gateway v1.0.2</p>
      </footer>
    </div>
  );
}

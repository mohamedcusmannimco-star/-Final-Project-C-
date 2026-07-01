import React, { useState, useEffect } from 'react';
import { Play, Radio, Calendar, Info, ShieldCheck, Clock, ExternalLink } from 'lucide-react';

export default function Welcome({ onNavigate, onEnterLogin, programs = [] }) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [currentShow, setCurrentShow] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!programs || programs.length === 0) return;
    
    // Simple dynamic show checker based on hours
    const currentHour = currentTime.getHours();
    const currentMinute = currentTime.getMinutes();
    const timeVal = currentHour * 60 + currentMinute; // in minutes

    const found = programs.find(p => {
      if (!p.startTime || !p.endTime) return false;
      const [sh, sm] = p.startTime.split(':').map(Number);
      const [eh, em] = p.endTime.split(':').map(Number);
      const startVal = sh * 60 + (sm || 0);
      const endVal = eh * 60 + (em || 0);
      
      if (startVal <= endVal) {
        return timeVal >= startVal && timeVal < endVal;
      } else {
        // Over midnight
        return timeVal >= startVal || timeVal < endVal;
      }
    });

    setCurrentShow(found || null);
  }, [currentTime, programs]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between" id="welcome-page">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-800">
        {/* Abstract soundwaves backplate */}
        <div className="absolute inset-0 opacity-10 flex items-center justify-around pointer-events-none">
          {[...Array(24)].map((_, i) => (
            <div
              key={i}
              className="w-1 bg-amber-500 rounded-full animate-pulse"
              style={{
                height: `${Math.sin(i) * 60 + 80}px`,
                animationDelay: `${i * 0.15}s`,
                animationDuration: '1.5s'
              }}
            />
          ))}
        </div>

        <div className="max-w-6xl mx-auto px-6 py-20 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex-1 space-y-6 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-400 rounded-full text-xs font-medium tracking-wide uppercase">
              <Radio className="w-3.5 h-3.5 animate-pulse" /> Live Broadcasting
            </div>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight">
              Halgan <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-200">Radio</span>
            </h1>
            <p className="text-lg text-slate-400 max-w-xl">
              Connecting communities with high-quality news, Somali culture, educational programming, and dynamic entertainment. Empowering presenters and keeping listeners informed 24/7.
            </p>
            
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
              <button
                id="btn-nav-about"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-lg transition-all border border-slate-700 shadow-md"
              >
                <Info className="w-4 h-4" /> About Us
              </button>
              <button
                id="btn-nav-login"
                onClick={onEnterLogin}
                className="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-lg transition-all shadow-lg shadow-amber-500/15 hover:shadow-amber-500/30"
              >
                <ShieldCheck className="w-4 h-4" /> Portal Login
              </button>
            </div>
          </div>

          {/* Dynamic player status box */}
          <div className="w-full max-w-md bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl relative">
            <div className="absolute top-4 right-4 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-500 font-bold">On Air</span>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-amber-500/20 border border-amber-500/40 rounded-full flex items-center justify-center text-amber-400">
                <Radio className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <h3 className="font-bold text-slate-200 text-lg">Broadcast Status</h3>
                <p className="text-xs text-slate-400 font-mono">
                  {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                </p>
              </div>
            </div>

            <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-4 space-y-3">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block">Current Show</span>
              {currentShow ? (
                <div>
                  <h4 className="text-amber-400 font-bold text-base">{currentShow.programName}</h4>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2">{currentShow.description}</p>
                  <div className="flex items-center gap-2 mt-3 text-[11px] text-slate-500 font-mono">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{currentShow.startTime} - {currentShow.endTime}</span>
                  </div>
                </div>
              ) : (
                <div>
                  <h4 className="text-slate-400 font-medium text-sm italic">Music Non-Stop Playlist</h4>
                  <p className="text-xs text-slate-500 mt-1">Intermission music broadcasting live across all frequencies.</p>
                  <div className="flex items-center gap-2 mt-3 text-[11px] text-slate-500 font-mono">
                    <Clock className="w-3.5 h-3.5" />
                    <span>24 Hours Continuous</span>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span>Freq: <strong className="text-slate-300">88.5 MHz</strong> FM</span>
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> Live Stream</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick stats on cards */}
      <div className="max-w-6xl mx-auto px-6 py-12 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900 border border-slate-800/60 p-6 rounded-xl hover:border-slate-700/80 transition-all group">
            <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-400 mb-4 group-hover:bg-blue-500/20 transition-all">
              <Calendar className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Flexible Programs</h3>
            <p className="text-sm text-slate-400">
              A comprehensive daily lineup covering Somali culture, world news, live educational shows, and religious programming.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800/60 p-6 rounded-xl hover:border-slate-700/80 transition-all group">
            <div className="w-10 h-10 bg-amber-500/10 rounded-lg flex items-center justify-center text-amber-400 mb-4 group-hover:bg-amber-500/20 transition-all">
              <Radio className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Live Broadcast Logs</h3>
            <p className="text-sm text-slate-400">
              Meticulously tracked broadcast sessions led by professional hosts and certified presenters representing the voice of the nation.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800/60 p-6 rounded-xl hover:border-slate-700/80 transition-all group">
            <div className="w-10 h-10 bg-emerald-500/10 rounded-lg flex items-center justify-center text-emerald-400 mb-4 group-hover:bg-emerald-500/20 transition-all">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Role-Based Operations</h3>
            <p className="text-sm text-slate-400">
              Secure administration controls enabling station directors to manage logs and presenters to review scheduled shows.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-slate-500 text-xs">
        <p>© 2026 Halgan Radio Management System. All Rights Reserved.</p>
        <p className="mt-1 text-slate-600">Built with modern React & C# RESTful API Integrations.</p>
      </footer>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import Welcome from './components/Welcome';
import About from './components/About';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import { api, getApiSettings, saveApiSettings, checkApiHealth } from './api';
import { Wifi, AlertTriangle, Play, HelpCircle, X, ShieldAlert, Sparkles, Database } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState('welcome');
  const [currentUser, setCurrentUser] = useState(null);
  
  // High-level data to pass to Welcome & About page
  const [programsList, setProgramsList] = useState([]);
  const [usersList, setUsersList] = useState([]);
  const [apiError, setApiError] = useState(null);
  const [errorDismissed, setErrorDismissed] = useState(false);
  const [isRetrying, setIsRetrying] = useState(false);
  const [customUrlInput, setCustomUrlInput] = useState('');

  const loadBaseData = async () => {
    const settings = getApiSettings();
    try {
      const progs = await api.Programs.getAll();
      const users = await api.Users.getAll();
      setProgramsList(Array.isArray(progs) ? progs : []);
      setUsersList(Array.isArray(users) ? users : []);
      setApiError(null);
    } catch (e) {
      console.warn("Could not connect to live C# database server. Check your backend status.", e);
      setApiError({
        message: e.message || "Failed to fetch from live ASP.NET Core database server",
        baseUrl: settings.baseUrl
      });
      setCustomUrlInput(settings.baseUrl);
    }
  };

  useEffect(() => {
    loadBaseData();

    // Listen to settings changed to reload database records
    const handleSettingsChange = () => {
      loadBaseData();
    };

    window.addEventListener('halgan_settings_changed', handleSettingsChange);
    return () => window.removeEventListener('halgan_settings_changed', handleSettingsChange);
  }, []);

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage('welcome');
  };

  // Retry the connection
  const handleRetryConnection = async () => {
    setIsRetrying(true);
    const isOnline = await checkApiHealth();
    if (isOnline) {
      saveApiSettings(customUrlInput);
      await loadBaseData();
    } else {
      // Direct call failed again, reload fully to trigger fetch
      await loadBaseData();
    }
    setIsRetrying(false);
  };

  const handleSaveAndConnect = () => {
    saveApiSettings(customUrlInput);
    loadBaseData();
  };

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-100 relative flex flex-col" id="halgan-radio-root">
      
      {/* Page Routing Switcher */}
      {currentPage === 'welcome' && (
        <Welcome 
          onNavigate={handleNavigate} 
          onEnterLogin={() => handleNavigate('login')} 
          programs={programsList}
        />
      )}

      {currentPage === 'about' && (
        <About 
          onBack={() => handleNavigate('welcome')} 
          programs={programsList}
        />
      )}

      {currentPage === 'login' && (
        <Login 
          onBack={() => handleNavigate('welcome')} 
          onLoginSuccess={handleLoginSuccess}
          users={usersList}
        />
      )}

      {currentPage === 'dashboard' && currentUser && (
        <Dashboard 
          currentUser={currentUser} 
          onLogout={handleLogout}
        />
      )}

      {/* Floating Database Connection Assistant (Overlay Alert when direct C# fetch fails) */}
      {apiError && !errorDismissed && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="w-full max-w-xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden text-left relative">
            
            {/* Dismiss/Close Button to browse UI static views */}
            <button
              onClick={() => setErrorDismissed(true)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-950/45 p-1.5 rounded-full border border-slate-800 hover:border-slate-700 transition-all cursor-pointer"
              title="Browse application UI (No server needed)"
            >
              <X className="w-4.5 h-4.5" />
            </button>

            {/* Header Banner */}
            <div className="bg-amber-500/10 border-b border-slate-800 p-5 flex items-start gap-4">
              <div className="p-3 bg-amber-500/20 text-amber-400 rounded-xl">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div className="flex-1 pr-8">
                <h3 className="text-lg font-bold text-slate-100 font-sans">Database Gateway Unreachable</h3>
                <p className="text-xs text-slate-400 mt-1 font-mono">
                  Origin URL Error: {apiError.message}
                </p>
              </div>
            </div>

            {/* Explanation / Setup Instructions */}
            <div className="p-6 space-y-5">
              <p className="text-xs text-slate-300 leading-relaxed">
                This React web interface is configured to communicate directly with your running <strong className="text-amber-400 font-mono">ASP.NET Core REST API</strong> at <code className="text-slate-100 font-mono px-1.5 py-0.5 bg-slate-950 rounded border border-slate-800">{apiError.baseUrl}</code> to read your real SQL Server database.
              </p>

              <div className="space-y-3 bg-slate-950 border border-slate-800/80 p-4 rounded-xl">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5 text-blue-400" />
                  Quick Fix Checklist (Take 15 seconds)
                </h4>
                <ul className="text-xs space-y-2.5 text-slate-300 pl-1">
                  <li className="flex items-start gap-2">
                    <span className="text-[10px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded font-mono font-bold">1</span>
                    <span>
                      Make sure your C# API project is running (execute <code className="text-amber-400 font-mono">dotnet run</code> in your backend project folder).
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[10px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded font-mono font-bold">2</span>
                    <span>
                      Open <a href={`${apiError.baseUrl}/api/Users`} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline font-mono inline-flex items-center gap-0.5">
                        {apiError.baseUrl}/api/Users
                      </a> in a new tab and click <strong>Advanced / Proceed (unsafe)</strong>. This allows your browser to trust the self-signed HTTPS development certificate.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[10px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded font-mono font-bold">3</span>
                    <span>
                      Verify that CORS policy is enabled in your C# <code className="text-slate-400 font-mono">Program.cs</code> configuration.
                    </span>
                  </li>
                </ul>
              </div>

              {/* URL override */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-400 block font-sans">
                  Change C# API Port / Host Address
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={customUrlInput}
                    onChange={(e) => setCustomUrlInput(e.target.value)}
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs font-mono text-slate-100 focus:outline-none focus:border-amber-500"
                    placeholder="https://localhost:7001"
                  />
                  <button
                    onClick={handleSaveAndConnect}
                    className="bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-semibold px-4 py-2 rounded-lg transition-all cursor-pointer font-sans"
                  >
                    Save & Connect
                  </button>
                </div>
              </div>

              {/* Fallback buttons */}
              <div className="pt-2 border-t border-slate-800 flex justify-end">
                <button
                  onClick={handleRetryConnection}
                  disabled={isRetrying}
                  className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold py-2.5 px-5 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-50"
                >
                  {isRetrying ? (
                    <div className="w-3.5 h-3.5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <Wifi className="w-4 h-4 text-slate-950" />
                  )}
                  Retry C# API Connection
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* Reopen Assistant Pill */}
      {apiError && errorDismissed && (
        <div className="fixed bottom-4 right-4 z-40 animate-bounce">
          <button
            onClick={() => setErrorDismissed(false)}
            className="flex items-center gap-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 px-3.5 py-2.5 rounded-xl text-xs font-semibold shadow-lg transition-all cursor-pointer font-sans"
          >
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
            C# API Connection Issue (Setup)
          </button>
        </div>
      )}

    </div>
  );
}

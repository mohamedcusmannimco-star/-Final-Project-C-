import React, { useState, useEffect } from 'react';
import { 
  Users, Radio, Signal, BarChart3, ListChecks, FileText, Settings, 
  Plus, Edit, Trash2, Search, LogOut, CheckCircle, AlertTriangle, 
  User, Shield, Calendar, Clock, Database, Wifi, WifiOff, FileDown, Printer 
} from 'lucide-react';
import { api, getApiSettings, saveApiSettings, checkApiHealth } from '../api';

export default function Dashboard({ currentUser, onLogout }) {
  // Navigation State
  const [activeTab, setActiveTab] = useState('statistics');

  // API Mode & Telemetry Settings
  const [apiSettings, setApiSettings] = useState(getApiSettings());
  const [apiIsOnline, setApiIsOnline] = useState(false);
  const [isCheckingHealth, setIsCheckingHealth] = useState(false);

  // Entities State
  const [users, setUsers] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [broadcasts, setBroadcasts] = useState([]);

  // Filter/Search States
  const [userSearchQuery, setUserSearchQuery] = useState('');
  const [programSearchQuery, setProgramSearchQuery] = useState('');
  const [broadcastSearchQuery, setBroadcastSearchQuery] = useState('');

  // Form Modals State
  const [modalType, setModalType] = useState(null); // 'user' | 'program' | 'broadcast'
  const [modalAction, setModalAction] = useState('create'); // 'create' | 'edit'
  const [selectedEntity, setSelectedEntity] = useState(null);

  // Form Fields State - User
  const [userForm, setUserForm] = useState({ fullName: '', email: '', password: '', role: 'Presenter' });
  // Form Fields State - Program
  const [programForm, setProgramForm] = useState({ programName: '', description: '', startTime: '08:00', endTime: '10:00' });
  // Form Fields State - Broadcast
  const [broadcastForm, setBroadcastForm] = useState({ programId: '', userId: '', broadcastDate: '' });

  // Reports Filter State
  const [reportFilterUser, setReportFilterUser] = useState('');
  const [reportFilterDate, setReportFilterDate] = useState('');
  const [generatedReportData, setGeneratedReportData] = useState([]);

  // Alert Notifications
  const [toast, setToast] = useState(null);

  // Load all initial data and settings
  useEffect(() => {
    fetchData();
    checkConnection();
    
    const handleSettingsChange = () => {
      setApiSettings(getApiSettings());
      fetchData();
      checkConnection();
    };
    
    window.addEventListener('halgan_settings_changed', handleSettingsChange);
    return () => window.removeEventListener('halgan_settings_changed', handleSettingsChange);
  }, []);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const checkConnection = async () => {
    setIsCheckingHealth(true);
    const online = await checkApiHealth();
    setApiIsOnline(online);
    setIsCheckingHealth(false);
  };

  const fetchData = async () => {
    try {
      const usersData = await api.Users.getAll();
      const programsData = await api.Programs.getAll();
      const broadcastsData = await api.Broadcasts.getAll();
      
      setUsers(Array.isArray(usersData) ? usersData : []);
      setPrograms(Array.isArray(programsData) ? programsData : []);
      setBroadcasts(Array.isArray(broadcastsData) ? broadcastsData : []);
    } catch (err) {
      console.warn("Error loading data from live C# API server:", err);
      showToast("Error synchronizing with API: " + err.message, "error");
    }
  };

  // ==========================================
  // USERS CRUD OPERATIONS
  // ==========================================
  const handleUserSearch = async (e) => {
    e.preventDefault();
    try {
      if (userSearchQuery.trim() === '') {
        const all = await api.Users.getAll();
        setUsers(all);
      } else {
        const searchResults = await api.Users.search(userSearchQuery);
        setUsers(searchResults);
      }
    } catch (err) {
      showToast("Search failed: " + err.message, "error");
    }
  };

  const handleCreateOrUpdateUser = async (e) => {
    e.preventDefault();
    try {
      if (modalAction === 'create') {
        const msg = await api.Users.create(userForm);
        showToast(msg || "User Added Successfully!");
      } else {
        const payload = { ...userForm, userId: selectedEntity.userId };
        const msg = await api.Users.update(payload);
        showToast(msg || "User Updated Successfully!");
      }
      setModalType(null);
      fetchData();
    } catch (err) {
      showToast("Operation failed: " + err.message, "error");
    }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      const msg = await api.Users.delete(id);
      showToast(msg || "User Deleted Successfully!");
      fetchData();
    } catch (err) {
      showToast("Delete failed: " + err.message, "error");
    }
  };

  const openUserModal = (action, user = null) => {
    setModalAction(action);
    setSelectedEntity(user);
    if (action === 'edit' && user) {
      setUserForm({
        fullName: user.fullName,
        email: user.email,
        password: user.password,
        role: user.role
      });
    } else {
      setUserForm({ fullName: '', email: '', password: '', role: 'Presenter' });
    }
    setModalType('user');
  };

  // ==========================================
  // PROGRAMS CRUD OPERATIONS
  // ==========================================
  const handleProgramSearch = async (e) => {
    e.preventDefault();
    try {
      if (programSearchQuery.trim() === '') {
        const all = await api.Programs.getAll();
        setPrograms(all);
      } else {
        const searchResults = await api.Programs.search(programSearchQuery);
        setPrograms(searchResults);
      }
    } catch (err) {
      showToast("Search failed: " + err.message, "error");
    }
  };

  const handleCreateOrUpdateProgram = async (e) => {
    e.preventDefault();
    try {
      // API expects start/end times in standard format. If they lack seconds, append them.
      let startTime = programForm.startTime;
      let endTime = programForm.endTime;
      if (startTime.split(':').length === 2) startTime += ':00';
      if (endTime.split(':').length === 2) endTime += ':00';

      const payload = {
        ...programForm,
        startTime: startTime,
        endTime: endTime
      };

      if (modalAction === 'create') {
        const msg = await api.Programs.create(payload);
        showToast(msg || "Program Added Successfully!");
      } else {
        const editPayload = { ...payload, programId: selectedEntity.programId };
        const msg = await api.Programs.update(editPayload);
        showToast(msg || "Program Updated Successfully!");
      }
      setModalType(null);
      fetchData();
    } catch (err) {
      showToast("Operation failed: " + err.message, "error");
    }
  };

  const handleDeleteProgram = async (id) => {
    if (!window.confirm("Are you sure you want to delete this program?")) return;
    try {
      const msg = await api.Programs.delete(id);
      showToast(msg || "Program Deleted Successfully!");
      fetchData();
    } catch (err) {
      showToast("Delete failed: " + err.message, "error");
    }
  };

  const openProgramModal = (action, program = null) => {
    setModalAction(action);
    setSelectedEntity(program);
    if (action === 'edit' && program) {
      // Cut off seconds for input type="time"
      const formatTime = (t) => t ? t.substring(0, 5) : '08:00';
      setProgramForm({
        programName: program.programName,
        description: program.description,
        startTime: formatTime(program.startTime),
        endTime: formatTime(program.endTime)
      });
    } else {
      setProgramForm({ programName: '', description: '', startTime: '08:00', endTime: '10:00' });
    }
    setModalType('program');
  };

  // ==========================================
  // BROADCASTS CRUD OPERATIONS
  // ==========================================
  const handleBroadcastSearch = async (e) => {
    e.preventDefault();
    try {
      if (broadcastSearchQuery.trim() === '') {
        const all = await api.Broadcasts.getAll();
        setBroadcasts(all);
      } else {
        const searchResults = await api.Broadcasts.search(broadcastSearchQuery);
        setBroadcasts(searchResults);
      }
    } catch (err) {
      showToast("Search failed: " + err.message, "error");
    }
  };

  const handleCreateOrUpdateBroadcast = async (e) => {
    e.preventDefault();
    if (!broadcastForm.programId || !broadcastForm.userId) {
      showToast("Please select a program and presenter", "error");
      return;
    }
    try {
      const payload = {
        programId: Number(broadcastForm.programId),
        userId: Number(broadcastForm.userId),
        broadcastDate: broadcastForm.broadcastDate
      };

      if (modalAction === 'create') {
        const msg = await api.Broadcasts.create(payload);
        showToast(msg || "Broadcast Logged Successfully!");
      } else {
        const editPayload = { ...payload, broadcastId: selectedEntity.broadcastId };
        const msg = await api.Broadcasts.update(editPayload);
        showToast(msg || "Broadcast Updated Successfully!");
      }
      setModalType(null);
      fetchData();
    } catch (err) {
      showToast("Operation failed: " + err.message, "error");
    }
  };

  const handleDeleteBroadcast = async (id) => {
    if (!window.confirm("Are you sure you want to delete this broadcast record?")) return;
    try {
      const msg = await api.Broadcasts.delete(id);
      showToast(msg || "Broadcast Deleted Successfully!");
      fetchData();
    } catch (err) {
      showToast("Delete failed: " + err.message, "error");
    }
  };

  const openBroadcastModal = (action, broadcast = null) => {
    setModalAction(action);
    setSelectedEntity(broadcast);
    if (action === 'edit' && broadcast) {
      // Formats full timestamp to YYYY-MM-DD
      const formatDate = (d) => d ? d.split('T')[0] : '';
      setBroadcastForm({
        programId: broadcast.programId.toString(),
        userId: broadcast.userId.toString(),
        broadcastDate: formatDate(broadcast.broadcastDate)
      });
    } else {
      const today = new Date().toISOString().split('T')[0];
      setBroadcastForm({
        programId: programs[0]?.programId?.toString() || '',
        userId: users[0]?.userId?.toString() || '',
        broadcastDate: today
      });
    }
    setModalType('broadcast');
  };

  // Helper resolvers for displaying IDs gracefully
  const resolveProgramName = (id) => {
    const p = programs.find(item => item.programId === id);
    return p ? p.programName : `Program #${id}`;
  };

  const resolvePresenterName = (id) => {
    const u = users.find(item => item.userId === id);
    return u ? u.fullName : `Presenter #${id}`;
  };

  const resolveDateStr = (dateStr) => {
    if (!dateStr) return '';
    return dateStr.split('T')[0];
  };

  // ==========================================
  // API CONNECTION CONTROLS
  // ==========================================
  const updateApiBaseUrl = (url) => {
    saveApiSettings(url);
    showToast(`Updated C# API URL connection endpoint.`);
  };

  // ==========================================
  // REPORTS GENERATOR
  // ==========================================
  const generateReport = (e) => {
    e.preventDefault();
    let results = [...broadcasts];

    if (reportFilterUser) {
      results = results.filter(b => b.userId === Number(reportFilterUser));
    }
    if (reportFilterDate) {
      results = results.filter(b => b.broadcastDate.startsWith(reportFilterDate));
    }

    setGeneratedReportData(results);
    showToast(`Report compiled with ${results.length} record(s).`);
  };

  const exportReportToCSV = () => {
    if (generatedReportData.length === 0) {
      showToast("Please compile report data first", "error");
      return;
    }
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Broadcast ID,Program Name,Presenter,Broadcast Date\r\n";
    
    generatedReportData.forEach(b => {
      csvContent += `${b.broadcastId},"${resolveProgramName(b.programId)}","${resolvePresenterName(b.userId)}",${resolveDateStr(b.broadcastDate)}\r\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `HalganRadio_Report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("CSV report download triggered!");
  };

  const printReport = () => {
    window.print();
  };

  // Role checking helpers
  const isAdmin = currentUser.role?.toLowerCase() === 'admin';
  const isPresenter = currentUser.role?.toLowerCase() === 'presenter';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row" id="dashboard-layout">
      
      {/* Toast Alert Banner */}
      {toast && (
        <div className={`fixed top-4 right-4 z-50 px-4 py-3.5 rounded-lg border shadow-xl flex items-center gap-3 transition-all duration-300 ${
          toast.type === 'error' 
            ? 'bg-rose-500/15 border-rose-500/30 text-rose-300' 
            : 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
        }`}>
          {toast.type === 'error' ? <AlertTriangle className="w-5 h-5 shrink-0" /> : <CheckCircle className="w-5 h-5 shrink-0" />}
          <span className="text-sm font-medium">{toast.message}</span>
        </div>
      )}

      {/* SIDEBAR NAVIGATION */}
      <aside className="w-full md:w-64 bg-slate-900 border-r border-slate-800 flex flex-col justify-between shrink-0">
        <div>
          {/* Logo Brand */}
          <div className="p-6 border-b border-slate-800">
            <div className="flex items-center gap-2 text-amber-400">
              <Radio className="w-6 h-6 animate-pulse" />
              <span className="font-bold tracking-wider text-white text-lg">Halgan Radio</span>
            </div>
            <div className="mt-3 flex items-center gap-2 bg-slate-950/80 px-2.5 py-1.5 rounded-md border border-slate-800">
              <div className="w-6 h-6 bg-amber-500/10 text-amber-400 rounded-full flex items-center justify-center text-xs">
                {isAdmin ? <Shield className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
              </div>
              <div className="truncate text-left">
                <span className="text-[11px] font-bold text-slate-200 block truncate">{currentUser.fullName}</span>
                <span className="text-[9px] font-mono tracking-wider uppercase text-slate-500">{currentUser.role}</span>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1">
            <button
              onClick={() => setActiveTab('statistics')}
              className={`w-full text-left inline-flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all cursor-pointer ${
                activeTab === 'statistics' 
                  ? 'bg-amber-500 text-slate-950 font-bold' 
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-white'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Statistics</span>
            </button>

            <button
              onClick={() => setActiveTab('users')}
              className={`w-full text-left inline-flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all cursor-pointer ${
                activeTab === 'users' 
                  ? 'bg-amber-500 text-slate-950 font-bold' 
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-white'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Users</span>
              {isPresenter && <span className="ml-auto text-[9px] bg-slate-950 px-1.5 py-0.5 rounded text-slate-500 font-mono">Read</span>}
            </button>

            <button
              onClick={() => setActiveTab('programs')}
              className={`w-full text-left inline-flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all cursor-pointer ${
                activeTab === 'programs' 
                  ? 'bg-amber-500 text-slate-950 font-bold' 
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-white'
              }`}
            >
              <Radio className="w-4 h-4" />
              <span>Programs</span>
              {isPresenter && <span className="ml-auto text-[9px] bg-slate-950 px-1.5 py-0.5 rounded text-slate-500 font-mono">Read</span>}
            </button>

            <button
              onClick={() => setActiveTab('broadcasts')}
              className={`w-full text-left inline-flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all cursor-pointer ${
                activeTab === 'broadcasts' 
                  ? 'bg-amber-500 text-slate-950 font-bold' 
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-white'
              }`}
            >
              <Signal className="w-4 h-4" />
              <span>Broadcasts</span>
              {isPresenter && <span className="ml-auto text-[9px] bg-slate-950 px-1.5 py-0.5 rounded text-slate-500 font-mono">Read</span>}
            </button>

            <button
              onClick={() => setActiveTab('lists')}
              className={`w-full text-left inline-flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all cursor-pointer ${
                activeTab === 'lists' 
                  ? 'bg-amber-500 text-slate-950 font-bold' 
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-white'
              }`}
            >
              <ListChecks className="w-4 h-4" />
              <span>Directory Lists</span>
            </button>

            <button
              onClick={() => setActiveTab('reports')}
              className={`w-full text-left inline-flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all cursor-pointer ${
                activeTab === 'reports' 
                  ? 'bg-amber-500 text-slate-950 font-bold' 
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-white'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Reports Generator</span>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full text-left inline-flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all cursor-pointer ${
                activeTab === 'settings' 
                  ? 'bg-amber-500 text-slate-950 font-bold' 
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-white'
              }`}
            >
              <Settings className="w-4 h-4" />
              <span>API Settings</span>
            </button>
          </nav>
        </div>

        {/* User logout */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/40">
          <button
            onClick={onLogout}
            className="w-full inline-flex items-center justify-center gap-2.5 py-2 px-3 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 text-slate-400 hover:text-rose-400 text-xs font-semibold rounded-lg transition-all cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Portal Logout</span>
          </button>
        </div>
      </aside>

      {/* MAIN DASHBOARD PANEL CONTENT */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        
        {/* TOP STATUS CONTROL BAR */}
        <header className="bg-slate-900 border-b border-slate-800 px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight uppercase">
              {activeTab === 'statistics' && 'Overview & Statistics'}
              {activeTab === 'users' && 'Users Directory'}
              {activeTab === 'programs' && 'Programs Directory'}
              {activeTab === 'broadcasts' && 'Broadcast Logs'}
              {activeTab === 'lists' && 'Printable Directory Lists'}
              {activeTab === 'reports' && 'Custom Reports Compiler'}
              {activeTab === 'settings' && 'Halgan C# API Settings'}
            </h2>
            <p className="text-xs text-slate-400">Halgan Radio Broadcast Administration Control Center</p>
          </div>

          {/* Quick API Status HUD */}
          <div className="flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded-full border border-slate-800">
            <span className="text-[10px] text-slate-500 font-mono">DATABASE CONNECTION:</span>
            <div className="flex items-center gap-1.5">
              {apiIsOnline ? (
                <>
                  <span className="text-xs text-emerald-400 font-bold">ONLINE</span>
                  <Wifi className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
                </>
              ) : (
                <>
                  <span className="text-xs text-rose-400 font-bold">OFFLINE</span>
                  <WifiOff className="w-3.5 h-3.5 text-rose-500" />
                </>
              )}
            </div>
          </div>
        </header>

        {/* CONTAINER CONTENT */}
        <div className="p-8 max-w-6xl w-full mx-auto space-y-8 flex-1">
          
          {/* Read-Only Presenter Warning Ribbon */}
          {isPresenter && (activeTab === 'users' || activeTab === 'programs' || activeTab === 'broadcasts') && (
            <div className="bg-amber-500/10 border border-amber-500/20 text-amber-300 px-4 py-3 rounded-lg flex items-center gap-2.5 text-xs">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>Presenter Access: You are logged in with read-only permissions. CRUD operation modifiers are restricted.</span>
            </div>
          )}

          {/* ========================================================
              TAB: STATISTICS SECTION
              ======================================================== */}
          {activeTab === 'statistics' && (
            <div className="space-y-8" id="stats-tab">
              {/* Counter Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-900 border border-slate-800/60 p-6 rounded-xl flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-500 font-mono uppercase">Database Accounts</span>
                    <h3 className="text-3xl font-extrabold text-white mt-1">{users.length}</h3>
                    <p className="text-[10px] text-slate-400 mt-2">Active presenters and administrators</p>
                  </div>
                  <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center justify-center text-amber-400">
                    <Users className="w-6 h-6" />
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800/60 p-6 rounded-xl flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-500 font-mono uppercase">Scheduled Programs</span>
                    <h3 className="text-3xl font-extrabold text-white mt-1">{programs.length}</h3>
                    <p className="text-[10px] text-slate-400 mt-2">Unique on-air program formats</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center justify-center text-blue-400">
                    <Radio className="w-6 h-6" />
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800/60 p-6 rounded-xl flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-500 font-mono uppercase">Logged Broadcasts</span>
                    <h3 className="text-3xl font-extrabold text-white mt-1">{broadcasts.length}</h3>
                    <p className="text-[10px] text-slate-400 mt-2">Historical transmissions saved</p>
                  </div>
                  <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-400">
                    <Signal className="w-6 h-6" />
                  </div>
                </div>
              </div>

              {/* Graphical Analysis with pure CSS and layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Visual Broadcast schedule summary */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
                  <h4 className="font-bold text-white text-sm tracking-wider uppercase">Transmissions by Host</h4>
                  <div className="space-y-3 pt-2">
                    {users.map((u, i) => {
                      const count = broadcasts.filter(b => b.userId === u.userId).length;
                      const maxCount = broadcasts.length || 1;
                      const percent = (count / maxCount) * 100;
                      return (
                        <div key={i} className="space-y-1">
                          <div className="flex justify-between text-xs text-slate-400">
                            <span>{u.fullName} ({u.role})</span>
                            <span className="font-mono text-amber-400">{count} show(s)</span>
                          </div>
                          <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                            <div className="bg-amber-500 h-full rounded-full" style={{ width: `${percent}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Scheduled Times List view */}
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
                  <h4 className="font-bold text-white text-sm tracking-wider uppercase">Active Broadcast Schedule block</h4>
                  <div className="space-y-3 divide-y divide-slate-800/60">
                    {programs.map((p, i) => (
                      <div key={i} className="pt-3 flex items-center justify-between first:pt-0">
                        <div>
                          <h5 className="text-xs font-bold text-slate-300">{p.programName}</h5>
                          <p className="text-[10px] text-slate-500">{p.description}</p>
                        </div>
                        <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-800 text-[10px] font-mono text-amber-400 px-2.5 py-1 rounded-md">
                          <Clock className="w-3 h-3 text-slate-500" />
                          <span>{p.startTime} - {p.endTime}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================
              TAB: USERS DIRECTORY
              ======================================================== */}
          {activeTab === 'users' && (
            <div className="space-y-6" id="users-tab">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                {/* Search query form */}
                <form onSubmit={handleUserSearch} className="w-full sm:w-80 flex items-center gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                    <input
                      type="text"
                      placeholder="Search user by full name..."
                      value={userSearchQuery}
                      onChange={(e) => setUserSearchQuery(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 pl-9 pr-4 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-amber-500 transition-all"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-xs font-bold rounded-lg cursor-pointer transition-colors"
                  >
                    Find
                  </button>
                </form>

                {isAdmin && (
                  <button
                    onClick={() => openUserModal('create')}
                    className="w-full sm:auto inline-flex items-center justify-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold rounded-lg cursor-pointer transition-colors shadow-lg shadow-amber-500/10"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Create New User</span>
                  </button>
                )}
              </div>

              {/* Data Table */}
              <div className="bg-slate-900 border border-slate-800/80 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800 bg-slate-950/40 text-[10px] uppercase font-mono tracking-wider text-slate-500">
                        <th className="p-4 text-center">ID</th>
                        <th className="p-4">Full Name</th>
                        <th className="p-4">Email Address</th>
                        <th className="p-4">Account Role</th>
                        {isAdmin && <th className="p-4 text-right">Actions</th>}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 text-xs text-slate-300">
                      {users.length > 0 ? (
                        users.map((user) => (
                          <tr key={user.userId} className="hover:bg-slate-950/25 transition-colors">
                            <td className="p-4 text-center font-mono text-slate-500 font-semibold">{user.userId}</td>
                            <td className="p-4 font-bold text-white">{user.fullName}</td>
                            <td className="p-4 font-mono text-slate-400">{user.email}</td>
                            <td className="p-4">
                              <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-medium border ${
                                user.role?.toLowerCase() === 'admin' 
                                  ? 'bg-amber-500/10 border-amber-500/20 text-amber-400' 
                                  : 'bg-blue-500/10 border-blue-500/20 text-blue-400'
                              }`}>
                                {user.role?.toLowerCase() === 'admin' ? <Shield className="w-3 h-3" /> : <User className="w-3 h-3" />}
                                <span>{user.role}</span>
                              </span>
                            </td>
                            {isAdmin && (
                              <td className="p-4 text-right space-x-2">
                                <button
                                  onClick={() => openUserModal('edit', user)}
                                  className="inline-flex items-center gap-1 text-slate-400 hover:text-amber-400 hover:bg-amber-500/5 p-1.5 rounded transition-all cursor-pointer"
                                  title="Edit User"
                                >
                                  <Edit className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleDeleteUser(user.userId)}
                                  className="inline-flex items-center gap-1 text-slate-400 hover:text-rose-400 hover:bg-rose-500/5 p-1.5 rounded transition-all cursor-pointer"
                                  title="Delete User"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            )}
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={isAdmin ? 5 : 4} className="p-8 text-center text-slate-500 italic">No users found in database directory.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================
              TAB: PROGRAMS DIRECTORY
              ======================================================== */}
          {activeTab === 'programs' && (
            <div className="space-y-6" id="programs-tab">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                {/* Search query form */}
                <form onSubmit={handleProgramSearch} className="w-full sm:w-80 flex items-center gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                    <input
                      type="text"
                      placeholder="Search program by name..."
                      value={programSearchQuery}
                      onChange={(e) => setProgramSearchQuery(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 pl-9 pr-4 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-amber-500 transition-all"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-xs font-bold rounded-lg cursor-pointer transition-colors"
                  >
                    Find
                  </button>
                </form>

                {isAdmin && (
                  <button
                    onClick={() => openProgramModal('create')}
                    className="w-full sm:auto inline-flex items-center justify-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold rounded-lg cursor-pointer transition-colors shadow-lg shadow-amber-500/10"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Create New Program</span>
                  </button>
                )}
              </div>

              {/* Data Table */}
              <div className="bg-slate-900 border border-slate-800/80 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800 bg-slate-950/40 text-[10px] uppercase font-mono tracking-wider text-slate-500">
                        <th className="p-4 text-center">ID</th>
                        <th className="p-4">Program Name</th>
                        <th className="p-4">Description</th>
                        <th className="p-4">Transmission Hours</th>
                        {isAdmin && <th className="p-4 text-right">Actions</th>}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 text-xs text-slate-300">
                      {programs.length > 0 ? (
                        programs.map((prog) => (
                          <tr key={prog.programId} className="hover:bg-slate-950/25 transition-colors">
                            <td className="p-4 text-center font-mono text-slate-500 font-semibold">{prog.programId}</td>
                            <td className="p-4 font-bold text-white">{prog.programName}</td>
                            <td className="p-4 max-w-xs truncate text-slate-400" title={prog.description}>{prog.description}</td>
                            <td className="p-4 font-mono">
                              <span className="inline-flex items-center gap-1.5 text-amber-400 bg-slate-950/80 border border-slate-800 px-2 py-0.5 rounded text-[10px]">
                                <Clock className="w-3 h-3" />
                                <span>{prog.startTime} - {prog.endTime}</span>
                              </span>
                            </td>
                            {isAdmin && (
                              <td className="p-4 text-right space-x-2">
                                <button
                                  onClick={() => openProgramModal('edit', prog)}
                                  className="inline-flex items-center gap-1 text-slate-400 hover:text-amber-400 hover:bg-amber-500/5 p-1.5 rounded transition-all cursor-pointer"
                                  title="Edit Program"
                                >
                                  <Edit className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleDeleteProgram(prog.programId)}
                                  className="inline-flex items-center gap-1 text-slate-400 hover:text-rose-400 hover:bg-rose-500/5 p-1.5 rounded transition-all cursor-pointer"
                                  title="Delete Program"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            )}
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={isAdmin ? 5 : 4} className="p-8 text-center text-slate-500 italic">No programs found in schedule directory.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================
              TAB: BROADCASTS LOGS
              ======================================================== */}
          {activeTab === 'broadcasts' && (
            <div className="space-y-6" id="broadcasts-tab">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                {/* Search query form (Search by Date) */}
                <form onSubmit={handleBroadcastSearch} className="w-full sm:w-80 flex items-center gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                    <input
                      type="text"
                      placeholder="Search date (e.g. 2025-06-17)..."
                      value={broadcastSearchQuery}
                      onChange={(e) => setBroadcastSearchQuery(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 pl-9 pr-4 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-amber-500 transition-all"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-xs font-bold rounded-lg cursor-pointer transition-colors"
                  >
                    Find
                  </button>
                </form>

                {isAdmin && (
                  <button
                    onClick={() => openBroadcastModal('create')}
                    className="w-full sm:auto inline-flex items-center justify-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold rounded-lg cursor-pointer transition-colors shadow-lg shadow-amber-500/10"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Log Live Transmission</span>
                  </button>
                )}
              </div>

              {/* Data Table */}
              <div className="bg-slate-900 border border-slate-800/80 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800 bg-slate-950/40 text-[10px] uppercase font-mono tracking-wider text-slate-500">
                        <th className="p-4 text-center">Log ID</th>
                        <th className="p-4">Active Show Name</th>
                        <th className="p-4">Assigned Host</th>
                        <th className="p-4">Airdate (UTC)</th>
                        {isAdmin && <th className="p-4 text-right">Actions</th>}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 text-xs text-slate-300">
                      {broadcasts.length > 0 ? (
                        broadcasts.map((br) => (
                          <tr key={br.broadcastId} className="hover:bg-slate-950/25 transition-colors">
                            <td className="p-4 text-center font-mono text-slate-500 font-semibold">{br.broadcastId}</td>
                            <td className="p-4 font-bold text-white">{resolveProgramName(br.programId)}</td>
                            <td className="p-4 text-amber-400 font-medium">{resolvePresenterName(br.userId)}</td>
                            <td className="p-4 font-mono text-slate-400">
                              <span className="inline-flex items-center gap-1.5">
                                <Calendar className="w-3.5 h-3.5 text-slate-500" />
                                {resolveDateStr(br.broadcastDate)}
                              </span>
                            </td>
                            {isAdmin && (
                              <td className="p-4 text-right space-x-2">
                                <button
                                  onClick={() => openBroadcastModal('edit', br)}
                                  className="inline-flex items-center gap-1 text-slate-400 hover:text-amber-400 hover:bg-amber-500/5 p-1.5 rounded transition-all cursor-pointer"
                                  title="Edit Log"
                                >
                                  <Edit className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleDeleteBroadcast(br.broadcastId)}
                                  className="inline-flex items-center gap-1 text-slate-400 hover:text-rose-400 hover:bg-rose-500/5 p-1.5 rounded transition-all cursor-pointer"
                                  title="Delete Log"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            )}
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={isAdmin ? 5 : 4} className="p-8 text-center text-slate-500 italic">No historical broadcasts registered in DB.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================
              TAB: PRINTABLE DIRECTORY LISTS
              ======================================================== */}
          {activeTab === 'lists' && (
            <div className="space-y-8" id="lists-tab">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-white">Consolidated Transmissions & Hosts Directory</h3>
                  <p className="text-xs text-slate-400">A clean read-only unified summary directory for station records</p>
                </div>
                <button
                  onClick={printReport}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg text-xs font-bold transition-all cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Directory</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Presenters Directory Panel */}
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl space-y-4">
                  <h4 className="font-bold text-amber-400 text-sm tracking-wider uppercase flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span>Station Crew Directory</span>
                  </h4>
                  <div className="space-y-3">
                    {users.map((u, i) => (
                      <div key={i} className="flex items-center justify-between p-3 bg-slate-950/60 rounded-lg border border-slate-800">
                        <div>
                          <strong className="text-white text-xs block">{u.fullName}</strong>
                          <span className="text-[10px] text-slate-500 font-mono">{u.email}</span>
                        </div>
                        <span className={`text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded border ${
                          u.role?.toLowerCase() === 'admin' 
                            ? 'bg-amber-500/10 border-amber-500/20 text-amber-400' 
                            : 'bg-blue-500/10 border-blue-500/20 text-blue-400'
                        }`}>
                          {u.role}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Show Listings Panel */}
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl space-y-4">
                  <h4 className="font-bold text-blue-400 text-sm tracking-wider uppercase flex items-center gap-2">
                    <Radio className="w-4 h-4" />
                    <span>Active Show Rosters</span>
                  </h4>
                  <div className="space-y-3">
                    {programs.map((p, i) => (
                      <div key={i} className="p-3 bg-slate-950/60 rounded-lg border border-slate-800 space-y-2">
                        <div className="flex items-center justify-between">
                          <strong className="text-white text-xs">{p.programName}</strong>
                          <span className="text-[10px] font-mono text-amber-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">{p.startTime} - {p.endTime}</span>
                        </div>
                        <p className="text-[10px] text-slate-400 leading-relaxed">{p.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================
              TAB: REPORTS GENERATOR
              ======================================================== */}
          {activeTab === 'reports' && (
            <div className="space-y-6" id="reports-tab">
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl space-y-4">
                <h3 className="text-sm font-bold tracking-wider uppercase text-slate-300">Compile Broadcast Log Report</h3>
                
                <form onSubmit={generateReport} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400">Filter by Presenter</label>
                    <select
                      value={reportFilterUser}
                      onChange={(e) => setReportFilterUser(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                    >
                      <option value="">-- All Presenters --</option>
                      {users.map(u => (
                        <option key={u.userId} value={u.userId}>{u.fullName}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400">Filter by Specific Date</label>
                    <input
                      type="date"
                      value={reportFilterDate}
                      onChange={(e) => setReportFilterDate(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="flex items-end">
                    <button
                      type="submit"
                      className="w-full py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-lg text-xs transition-all cursor-pointer shadow-md"
                    >
                      Compile Report
                    </button>
                  </div>
                </form>
              </div>

              {/* Compiled Report Results */}
              {generatedReportData.length > 0 ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-slate-500">
                      Query completed: <strong className="text-slate-300">{generatedReportData.length} records found</strong>
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={exportReportToCSV}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                      >
                        <FileDown className="w-3.5 h-3.5" />
                        <span>Export CSV</span>
                      </button>
                      <button
                        onClick={printReport}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        <span>Print</span>
                      </button>
                    </div>
                  </div>

                  <div className="bg-slate-900 border border-slate-800/80 rounded-xl overflow-hidden">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-800 bg-slate-950/40 text-[10px] uppercase font-mono tracking-wider text-slate-500">
                          <th className="p-4 text-center">Log ID</th>
                          <th className="p-4">Active Show Name</th>
                          <th className="p-4">Assigned Host</th>
                          <th className="p-4">Airdate</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/60 text-xs text-slate-300">
                        {generatedReportData.map((b) => (
                          <tr key={b.broadcastId} className="hover:bg-slate-950/25 transition-colors">
                            <td className="p-4 text-center font-mono text-slate-500">{b.broadcastId}</td>
                            <td className="p-4 font-bold text-white">{resolveProgramName(b.programId)}</td>
                            <td className="p-4 text-amber-400">{resolvePresenterName(b.userId)}</td>
                            <td className="p-4 font-mono text-slate-400">{resolveDateStr(b.broadcastDate)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <div className="bg-slate-900 border border-slate-800/40 rounded-xl p-8 text-center text-slate-500 italic">
                  Select filters above and click 'Compile Report' to generate data listings.
                </div>
              )}
            </div>
          )}

          {/* ========================================================
              TAB: API SETTINGS SECTION
              ======================================================== */}
          {activeTab === 'settings' && (
            <div className="space-y-6" id="settings-tab">
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl space-y-6">
                <div>
                  <h3 className="text-base font-bold text-white">Database Gateway & Rest Integration Settings</h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Halgan Radio frontend is built to communicate directly with your running ASP.NET Core RESTful Web API and SQL Server database.
                  </p>
                </div>

                <div className="bg-slate-950 border border-slate-800/80 p-4 rounded-xl space-y-2">
                  <h4 className="text-xs font-bold text-amber-400 font-mono uppercase">Direct Database Integration Mode</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    This React application connects to your database via direct HTTP/fetch requests to your active ASP.NET Core controllers. It queries and persists record states directly to your backend SQL Server tables.
                  </p>
                </div>

                {/* C# Endpoint entry */}
                <div className="space-y-2 pt-2">
                  <label className="text-xs font-semibold text-slate-300 block">C# REST API Connection Endpoint URL</label>
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={apiSettings.baseUrl}
                      onChange={(e) => setApiSettings({ ...apiSettings, baseUrl: e.target.value })}
                      className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500 font-mono"
                    />
                    <button
                      onClick={() => updateApiBaseUrl(apiSettings.baseUrl)}
                      className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold rounded-lg cursor-pointer transition-colors"
                    >
                      Save Configuration
                    </button>
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono block">
                    Your default C# local connection config: <strong className="text-slate-400">https://localhost:7001</strong>
                  </span>
                </div>

                {/* Telemetry verification status */}
                <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400">Endpoint Status Telemetry:</span>
                    {apiIsOnline ? (
                      <span className="inline-flex items-center gap-1 text-xs text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                        <Wifi className="w-3.5 h-3.5" /> ONLINE
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs text-rose-400 font-bold bg-rose-500/10 px-2.5 py-0.5 rounded-full border border-rose-500/20">
                        <WifiOff className="w-3.5 h-3.5" /> OFFLINE / UNREACHABLE
                      </span>
                    )}
                  </div>

                  <button
                    onClick={checkConnection}
                    disabled={isCheckingHealth}
                    className="px-3 py-1.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 text-[10px] text-slate-400 font-bold rounded-lg cursor-pointer transition-colors"
                  >
                    {isCheckingHealth ? "Testing Integration..." : "Verify Live Connection Now"}
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      </main>

      {/* ========================================================
          MODAL COMPONENT: CREATE / EDIT RECORD MODAL
          ======================================================== */}
      {modalType && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl shadow-2xl p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-white text-base">
                {modalAction === 'create' ? 'Create New' : 'Edit Existing'}{' '}
                {modalType === 'user' && 'User Account'}
                {modalType === 'program' && 'Program Block'}
                {modalType === 'broadcast' && 'Broadcast Entry'}
              </h3>
              <button
                onClick={() => setModalType(null)}
                className="text-slate-500 hover:text-white transition-colors text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* FORM MODAL: USER */}
            {modalType === 'user' && (
              <form onSubmit={handleCreateOrUpdateUser} className="space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="text-slate-400 font-medium block">Full Name</label>
                  <input
                    type="text"
                    required
                    value={userForm.fullName}
                    onChange={(e) => setUserForm({ ...userForm, fullName: e.target.value })}
                    placeholder="e.g. Ahmed Ali"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-400 font-medium block">Email Address</label>
                  <input
                    type="email"
                    required
                    value={userForm.email}
                    onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                    placeholder="e.g. ahmed@gmail.com"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:border-amber-500 font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-400 font-medium block">Password</label>
                  <input
                    type="password"
                    required
                    value={userForm.password}
                    onChange={(e) => setUserForm({ ...userForm, password: e.target.value })}
                    placeholder="e.g. 123"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-400 font-medium block">Assigned Security Role</label>
                  <select
                    value={userForm.role}
                    onChange={(e) => setUserForm({ ...userForm, role: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="Admin">Admin</option>
                    <option value="Presenter">Presenter</option>
                  </select>
                </div>

                <div className="pt-4 border-t border-slate-800 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setModalType(null)}
                    className="px-4 py-2 bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-lg cursor-pointer"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            )}

            {/* FORM MODAL: PROGRAM */}
            {modalType === 'program' && (
              <form onSubmit={handleCreateOrUpdateProgram} className="space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="text-slate-400 font-medium block">Program Name</label>
                  <input
                    type="text"
                    required
                    value={programForm.programName}
                    onChange={(e) => setProgramForm({ ...programForm, programName: e.target.value })}
                    placeholder="e.g. Morning Show"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-400 font-medium block">Show Description</label>
                  <textarea
                    required
                    value={programForm.description}
                    onChange={(e) => setProgramForm({ ...programForm, description: e.target.value })}
                    placeholder="Provide description..."
                    rows={3}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-slate-400 font-medium block">Start Time</label>
                    <input
                      type="time"
                      required
                      value={programForm.startTime}
                      onChange={(e) => setProgramForm({ ...programForm, startTime: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:border-amber-500 font-mono"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-400 font-medium block">End Time</label>
                    <input
                      type="time"
                      required
                      value={programForm.endTime}
                      onChange={(e) => setProgramForm({ ...programForm, endTime: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:border-amber-500 font-mono"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setModalType(null)}
                    className="px-4 py-2 bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-lg cursor-pointer"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            )}

            {/* FORM MODAL: BROADCAST */}
            {modalType === 'broadcast' && (
              <form onSubmit={handleCreateOrUpdateBroadcast} className="space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="text-slate-400 font-medium block">Selected Program Show</label>
                  <select
                    value={broadcastForm.programId}
                    onChange={(e) => setBroadcastForm({ ...broadcastForm, programId: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="">-- Choose Show --</option>
                    {programs.map(p => (
                      <option key={p.programId} value={p.programId}>{p.programName}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-400 font-medium block">Host Presenter</label>
                  <select
                    value={broadcastForm.userId}
                    onChange={(e) => setBroadcastForm({ ...broadcastForm, userId: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="">-- Choose Presenter --</option>
                    {users.map(u => (
                      <option key={u.userId} value={u.userId}>{u.fullName}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-400 font-medium block">Broadcast Airdate</label>
                  <input
                    type="date"
                    required
                    value={broadcastForm.broadcastDate}
                    onChange={(e) => setBroadcastForm({ ...broadcastForm, broadcastDate: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:border-amber-500 font-mono"
                  />
                </div>

                <div className="pt-4 border-t border-slate-800 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setModalType(null)}
                    className="px-4 py-2 bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-lg cursor-pointer"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}

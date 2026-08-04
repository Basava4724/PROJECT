import React, { useState } from 'react';
import { 
  Bot, 
  Sparkles, 
  Lock, 
  Mail, 
  ShieldCheck, 
  UserCheck, 
  SlidersHorizontal, 
  ArrowRight, 
  KeyRound,
  CheckCircle2
} from 'lucide-react';

export default function LoginPage({ onLogin, facultyList }) {
  const [selectedRole, setSelectedRole] = useState('admin'); // 'admin' | 'faculty'
  const [email, setEmail] = useState('coordinator@univ.edu');
  const [password, setPassword] = useState('••••••••••••');
  const [selectedFacultyId, setSelectedFacultyId] = useState(facultyList[0]?.id || 'FAC-101');

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    if (selectedRole === 'admin') {
      onLogin({
        role: 'admin',
        name: 'Dr. Arthur Pendelton',
        title: 'Chief Exam Coordinator',
        email: email || 'coordinator@univ.edu',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
      });
    } else {
      const fac = facultyList.find(f => f.id === selectedFacultyId) || facultyList[0];
      onLogin({
        role: 'faculty',
        id: fac.id,
        name: fac.name,
        title: fac.role,
        email: fac.email,
        department: fac.department,
        building: fac.building,
        avatar: fac.avatar
      });
    }
  };

  const handleQuickDemoLogin = (roleType, facultyId = null) => {
    if (roleType === 'admin') {
      onLogin({
        role: 'admin',
        name: 'Dr. Arthur Pendelton',
        title: 'Chief Exam Coordinator',
        email: 'coordinator@univ.edu',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
      });
    } else {
      const fac = facultyList.find(f => f.id === facultyId) || facultyList[0];
      onLogin({
        role: 'faculty',
        id: fac.id,
        name: fac.name,
        title: fac.role,
        email: fac.email,
        department: fac.department,
        building: fac.building,
        avatar: fac.avatar
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center items-center p-4 relative overflow-hidden font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Dynamic Background Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-cyan-500/15 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-md space-y-6 relative z-10">
        
        {/* Brand Logo & Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 text-white shadow-xl shadow-indigo-500/25 mb-1">
            <Bot className="w-8 h-8 animate-pulse" />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">
            Invigili<span className="text-indigo-400">AI</span>
          </h1>
          <p className="text-xs text-slate-400 max-w-xs mx-auto leading-relaxed">
            AI-Powered Smart Exam Invigilator Allocation & Management System
          </p>
        </div>

        {/* Card Box */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800/80 shadow-2xl space-y-6">
          
          {/* Role Switcher Tabs */}
          <div className="grid grid-cols-2 p-1 bg-slate-900/90 rounded-2xl border border-slate-800">
            <button
              onClick={() => { setSelectedRole('admin'); setEmail('coordinator@univ.edu'); }}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedRole === 'admin'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Coordinator Login</span>
            </button>

            <button
              onClick={() => { setSelectedRole('faculty'); setEmail('faculty@univ.edu'); }}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedRole === 'faculty'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Faculty Login</span>
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleCustomSubmit} className="space-y-4">
            
            {selectedRole === 'faculty' ? (
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Select Faculty Profile
                </label>
                <select
                  value={selectedFacultyId}
                  onChange={(e) => setSelectedFacultyId(e.target.value)}
                  className="w-full p-3 rounded-xl bg-slate-950/90 border border-slate-800 text-white text-xs focus:outline-none focus:border-indigo-500 transition-all"
                >
                  {facultyList.map(f => (
                    <option key={f.id} value={f.id}>
                      {f.name} ({f.department})
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  University Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="coordinator@univ.edu"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950/90 border border-slate-800 text-white text-xs focus:outline-none focus:border-indigo-500 transition-all"
                  />
                </div>
              </div>
            )}

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-slate-300">
                  Password
                </label>
                <a href="#" onClick={(e) => e.preventDefault()} className="text-[11px] text-indigo-400 hover:underline">
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950/90 border border-slate-800 text-white text-xs focus:outline-none focus:border-indigo-500 transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 text-white font-bold text-xs shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              <span>Sign In to System</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Demo Login Preset Buttons */}
          <div className="pt-4 border-t border-slate-800/80 space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 text-center">
              ⚡ Quick Demo 1-Click Logins
            </div>

            <div className="space-y-1.5">
              <button
                type="button"
                onClick={() => handleQuickDemoLogin('admin')}
                className="w-full p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-indigo-500/40 text-xs text-slate-200 flex items-center justify-between transition-all group cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <div className="p-1 rounded bg-indigo-500/10 text-indigo-400">
                    <KeyRound className="w-3.5 h-3.5" />
                  </div>
                  <span className="font-semibold">Log in as Admin Coordinator</span>
                </div>
                <span className="text-[10px] text-indigo-400 font-bold group-hover:translate-x-0.5 transition-transform">
                  Demo &rarr;
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleQuickDemoLogin('faculty', 'FAC-101')}
                className="w-full p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-indigo-500/40 text-xs text-slate-200 flex items-center justify-between transition-all group cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <img 
                    src={facultyList[0]?.avatar} 
                    alt="Dr. Vance"
                    className="w-5 h-5 rounded-full object-cover"
                  />
                  <span className="font-semibold">Log in as Dr. Vance (Faculty)</span>
                </div>
                <span className="text-[10px] text-indigo-400 font-bold group-hover:translate-x-0.5 transition-transform">
                  Demo &rarr;
                </span>
              </button>
            </div>
          </div>

        </div>

        {/* Footer info */}
        <div className="text-center text-[11px] text-slate-500 flex items-center justify-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
          <span>University Constraint Satisfaction Engine v2.4</span>
        </div>

      </div>
    </div>
  );
}

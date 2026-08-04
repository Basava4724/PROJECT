import React from 'react';
import { 
  Bot, 
  SlidersHorizontal, 
  UserCheck, 
  ShieldCheck, 
  ArrowRight, 
  Sparkles, 
  Calendar, 
  Users, 
  Zap,
  CheckCircle2
} from 'lucide-react';

export default function RoleSelectionPage({ onSelectCoordinator, onSelectFaculty }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between p-4 sm:p-8 relative overflow-hidden font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/3 translate-x-1/2 translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[150px] pointer-events-none"></div>

      {/* Top Bar Logo */}
      <header className="flex items-center justify-between max-w-5xl mx-auto w-full relative z-10 pt-2">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 text-white shadow-lg shadow-indigo-500/25">
            <Bot className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-white">
              Invigili<span className="text-indigo-400">AI</span>
            </h1>
            <p className="text-[10px] text-slate-400 font-medium">Smart Allocation & Management</p>
          </div>
        </div>

        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs text-slate-400">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          <span>System Online v2.4</span>
        </div>
      </header>

      {/* Hero Body */}
      <main className="max-w-4xl mx-auto w-full my-auto py-8 space-y-10 relative z-10">
        
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-bold">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>AI-Powered University Examination Management System</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Select Your Authorization Portal
          </h2>

          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Choose your assigned role to access the AI Constraint Satisfaction Engine, view duty schedules, or manage emergency swaps.
          </p>
        </div>

        {/* 2 Portal Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Portal Card 1: Exam Coordinator */}
          <div 
            onClick={onSelectCoordinator}
            className="glass-panel p-7 rounded-3xl border border-indigo-500/20 hover:border-indigo-500/60 glass-card-hover cursor-pointer group flex flex-col justify-between space-y-6 shadow-xl relative overflow-hidden"
          >
            <div className="absolute right-0 top-0 translate-x-4 -translate-y-4 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-all"></div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="p-3.5 rounded-2xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-md">
                  <SlidersHorizontal className="w-7 h-7" />
                </div>

                <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                  Coordinator Privileges
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                  Exam Coordinator Portal
                </h3>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  For administrators and exam managers. Execute AI auto-allocations, balance workload distributions, and manage emergency swaps.
                </p>
              </div>

              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Run fresh AI constraint solver</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Resolve timetable & capacity conflicts</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Manage faculty directory & duty quotas</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-bold text-indigo-400 group-hover:text-indigo-300">
              <span>Sign In as Coordinator</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Portal Card 2: Faculty Member */}
          <div 
            onClick={onSelectFaculty}
            className="glass-panel p-7 rounded-3xl border border-cyan-500/20 hover:border-cyan-500/60 glass-card-hover cursor-pointer group flex flex-col justify-between space-y-6 shadow-xl relative overflow-hidden"
          >
            <div className="absolute right-0 top-0 translate-x-4 -translate-y-4 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-all"></div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="p-3.5 rounded-2xl bg-cyan-600/20 text-cyan-400 border border-cyan-500/30 group-hover:bg-cyan-600 group-hover:text-white transition-all shadow-md">
                  <UserCheck className="w-7 h-7" />
                </div>

                <span className="px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                  Faculty Access
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                  Faculty Member Portal
                </h3>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  For university teaching staff and professors. View assigned invigilation sessions, manage shift availability, and request duty swaps.
                </p>
              </div>

              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>View assigned invigilation calendar</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Check office-to-hall proximity map</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Submit emergency shift swap requests</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-bold text-cyan-400 group-hover:text-cyan-300">
              <span>Sign In as Faculty Member</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="text-center text-xs text-slate-500 relative z-10 py-2 border-t border-slate-900">
        InvigiliAI Exam Invigilator Allocation System &copy; 2026. Powered by Constraint Optimization.
      </footer>

    </div>
  );
}

import React, { useState } from 'react';
import { 
  Bot, 
  Sparkles, 
  UserCheck, 
  ShieldCheck, 
  AlertTriangle, 
  SlidersHorizontal, 
  MessageSquareCode,
  Zap,
  LogOut,
  Bell,
  Check,
  Smartphone,
  X
} from 'lucide-react';

export default function Header({ 
  currentUser,
  userRole, 
  setUserRole, 
  stats, 
  onRunAllocation, 
  onToggleAIPanel, 
  isAIPanelOpen,
  onOpenConflicts,
  onLogout,
  notifications = [],
  onMarkNotificationRead
}) {
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="sticky top-0 z-30 bg-slate-900/90 backdrop-blur-md border-b border-slate-800/80 px-4 lg:px-8 py-3 transition-all">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        
        {/* Brand & System Status */}
        <div className="flex items-center space-x-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 text-white shadow-lg shadow-indigo-500/25">
            <Bot className="w-6 h-6 animate-pulse" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold tracking-tight text-white">
                Invigili<span className="text-indigo-400">AI</span>
              </h1>
              <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                v2.4 Engine
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium hidden sm:block">
              Smart Exam Invigilator Allocation System
            </p>
          </div>
        </div>

        {/* Quick Stats Badges */}
        <div className="hidden lg:flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/60 border border-slate-700/50 text-xs">
            <span className="text-slate-400">Exams:</span>
            <span className="font-bold text-slate-100">{stats.totalExams}</span>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/60 border border-slate-700/50 text-xs">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-slate-400">AI Efficiency:</span>
            <span className="font-bold text-emerald-400">{stats.efficiencyScore}%</span>
          </div>

          {stats.conflictCount > 0 ? (
            <button 
              onClick={onOpenConflicts}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 font-semibold hover:bg-rose-500/20 transition-all cursor-pointer"
            >
              <AlertTriangle className="w-3.5 h-3.5 text-rose-400 animate-bounce" />
              <span>{stats.conflictCount} Conflicts</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400 font-medium">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Zero Conflicts</span>
            </div>
          )}
        </div>

        {/* Action Controls & Role Switcher */}
        <div className="flex items-center gap-3 flex-wrap relative">
          
          {/* Active Portal Role Badge */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800/80 border border-slate-700/60 text-xs">
            {userRole === 'admin' ? (
              <div className="flex items-center gap-1.5 text-indigo-300 font-bold">
                <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-400" />
                <span>Exam Coordinator Access</span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 text-cyan-300 font-bold">
                <UserCheck className="w-3.5 h-3.5 text-cyan-400" />
                <span>Faculty Portal Access</span>
              </div>
            )}
          </div>

          {/* Admin Auto-Allocation Trigger */}
          {userRole === 'admin' && (
            <button
              onClick={onRunAllocation}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white text-xs font-bold shadow-lg shadow-indigo-500/20 transition-all hover:scale-[1.02] cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-cyan-200" />
              <span>Run AI Allocation</span>
            </button>
          )}

          {/* Mobile Notifications Push Bell */}
          <div className="relative">
            <button
              onClick={() => setIsNotifOpen(!isNotifOpen)}
              className={`relative p-2 rounded-xl border transition-all cursor-pointer ${
                isNotifOpen
                  ? 'bg-amber-500/20 border-amber-500/50 text-amber-300'
                  : 'bg-slate-800/80 border-slate-700/70 text-slate-300 hover:bg-slate-700/60'
              }`}
              title="Mobile Push Notifications Feed"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 px-1.5 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-extrabold animate-bounce">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Mobile Notification Feed Popup */}
            {isNotifOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-slate-900 border border-slate-800 rounded-3xl p-4 shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-150 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <Smartphone className="w-4 h-4 text-amber-400" />
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                      Mobile Push Alerts ({notifications.length})
                    </h4>
                  </div>
                  <button 
                    onClick={() => setIsNotifOpen(false)}
                    className="text-slate-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-2.5 max-h-72 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="p-4 text-center text-xs text-slate-500">
                      No mobile push notifications yet.
                    </div>
                  ) : (
                    notifications.map((notif) => (
                      <div 
                        key={notif.id}
                        onClick={() => onMarkNotificationRead && onMarkNotificationRead(notif.id)}
                        className={`p-3 rounded-2xl border text-xs space-y-1 transition-all cursor-pointer ${
                          notif.read 
                            ? 'bg-slate-950/60 border-slate-800 text-slate-400' 
                            : 'bg-indigo-950/40 border-indigo-500/40 text-slate-200 shadow-md shadow-indigo-500/10'
                        }`}
                      >
                        <div className="flex items-center justify-between font-bold text-white">
                          <span>{notif.title}</span>
                          <span className="text-[10px] font-medium text-slate-500">{notif.time}</span>
                        </div>
                        <p className="text-[11px] leading-snug">{notif.message}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* AI Sidepanel Toggle */}
          <button
            onClick={onToggleAIPanel}
            className={`relative p-2 rounded-xl border transition-all cursor-pointer ${
              isAIPanelOpen 
                ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300'
                : 'bg-slate-800/80 border-slate-700/70 text-slate-300 hover:bg-slate-700/60'
            }`}
            title="Open AI Assistant Chatbot"
          >
            <MessageSquareCode className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-cyan-400"></span>
          </button>

          {/* User Profile Avatar & Logout */}
          <div className="flex items-center gap-3 pl-2 border-l border-slate-800">
            {currentUser && (
              <div className="flex items-center gap-2">
                <img 
                  src={currentUser.avatar} 
                  alt={currentUser.name}
                  className="w-8 h-8 rounded-full object-cover border border-indigo-500/40 shadow-sm"
                  title={currentUser.name}
                />
                <div className="hidden xl:block text-left">
                  <div className="text-xs font-bold text-white leading-tight truncate max-w-[130px]">
                    {currentUser.name}
                  </div>
                  <div className="text-[10px] text-slate-400 font-medium truncate max-w-[130px]">
                    {userRole === 'admin' ? 'Chief Coordinator' : currentUser.title || 'Faculty Member'}
                  </div>
                </div>
              </div>
            )}
            <button
              onClick={onLogout}
              className="px-2.5 py-1.5 rounded-xl bg-slate-800/80 border border-slate-700/70 text-slate-300 hover:text-rose-300 hover:bg-rose-500/10 hover:border-rose-500/30 transition-all cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
              title="Sign Out / Switch Portal Account"
            >
              <LogOut className="w-3.5 h-3.5 text-rose-400" />
              <span className="hidden sm:inline">Log Out</span>
            </button>
          </div>

        </div>

      </div>
    </header>
  );
}

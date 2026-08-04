import React from 'react';
import { 
  LayoutDashboard, 
  CalendarDays, 
  Users, 
  AlertOctagon, 
  UserCheck, 
  Sparkles,
  ChevronRight,
  Clock
} from 'lucide-react';

export default function Navigation({ activeTab, setActiveTab, userRole, conflictCount }) {
  const adminNav = [
    { id: 'dashboard', label: 'Dashboard & Analytics', icon: LayoutDashboard },
    { id: 'exams', label: 'Exam Schedule', icon: CalendarDays },
    { id: 'faculty', label: 'Faculty Directory', icon: Users },
    { id: 'conflicts', label: 'Conflict & Swap Hub', icon: AlertOctagon, badge: conflictCount },
  ];

  const facultyNav = [
    { id: 'my-duties', label: 'My Invigilation Duties', icon: UserCheck },
    { id: 'availability', label: 'My Shift Availability', icon: Clock },
  ];

  const navItems = userRole === 'admin' ? adminNav : facultyNav;

  return (
    <aside className="w-full md:w-64 bg-slate-900/60 border-b md:border-b-0 md:border-r border-slate-800/80 p-3 lg:p-4 flex flex-col justify-between shrink-0">
      <div className="space-y-1">
        <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
          {userRole === 'admin' ? 'Coordinator Menu' : 'Faculty Menu'}
        </div>
        
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all group cursor-pointer ${
                isActive
                  ? 'bg-indigo-600/15 text-indigo-300 border border-indigo-500/30 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border border-transparent'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${isActive ? 'text-indigo-400' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </div>

              {item.badge > 0 && (
                <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 animate-pulse">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* AI Solver Widget Box */}
      <div className="hidden md:block mt-6 p-4 rounded-2xl bg-gradient-to-br from-indigo-950/60 via-slate-900 to-slate-950 border border-indigo-500/20">
        <div className="flex items-center gap-2 text-indigo-400 font-semibold text-xs mb-1">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span>Constraint Engine Active</span>
        </div>
        <p className="text-xs text-slate-400 mb-3 leading-relaxed">
          {userRole === 'admin' 
            ? 'OR-Tools MIP solver balancing timetable non-overlaps & duty quotas in real-time.' 
            : 'Your shift availability directly guides the AI allocation algorithm.'}
        </p>
      </div>
    </aside>
  );
}

import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  Calendar, 
  UserCheck, 
  AlertTriangle, 
  Zap, 
  ArrowUpRight, 
  Building2, 
  CheckCircle2, 
  Sparkles,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

export default function Dashboard({ 
  exams, 
  facultyList, 
  stats, 
  onRunAllocation, 
  onOpenConflicts, 
  onSelectExam,
  onNavigateTab
}) {
  // Prepare workload data for Recharts
  const workloadChartData = facultyList.map(f => ({
    name: f.name.split(' ')[1] || f.name, // Last name or short name
    fullTitle: f.name,
    duties: f.currentDuties,
    maxDuties: f.maxDuties,
    dept: f.department
  }));

  // Status breakdown for Pie Chart
  const statusCounts = {
    "Fully Assigned": exams.filter(e => e.status === "Fully Assigned").length,
    "Partially Assigned": exams.filter(e => e.status === "Partially Assigned").length,
    "Conflict": exams.filter(e => e.status === "Conflict").length,
    "Unassigned": exams.filter(e => e.status === "Unassigned").length,
  };

  const pieData = [
    { name: "Fully Assigned", value: statusCounts["Fully Assigned"], color: "#10b981" },
    { name: "Partially Assigned", value: statusCounts["Partially Assigned"], color: "#f59e0b" },
    { name: "Conflict", value: statusCounts["Conflict"], color: "#f43f5e" },
    { name: "Unassigned", value: statusCounts["Unassigned"], color: "#64748b" },
  ].filter(d => d.value > 0);

  // Active alerts list
  const alertExams = exams.filter(e => e.hasConflict || e.status !== "Fully Assigned");

  return (
    <div className="space-y-6">
      
      {/* Top Banner / Welcome Callout */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-900/40 via-slate-900 to-cyan-950/40 border border-indigo-500/20 p-6 shadow-xl">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>AI Allocation Engine Active</span>
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Exam Invigilation Management Control Center
            </h2>
            <p className="text-slate-400 text-sm mt-1 max-w-2xl leading-relaxed">
              Real-time MIP optimization model balancing timetable non-overlaps, room proximity, and fair workload distribution across university faculties.
            </p>
          </div>
          
          <button
            onClick={onRunAllocation}
            className="self-start md:self-center flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 text-white font-bold text-sm shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-[1.02] transition-all cursor-pointer shrink-0"
          >
            <Sparkles className="w-4 h-4 text-cyan-200" />
            <span>Run Fresh AI Allocation</span>
          </button>
        </div>
      </div>

      {/* 4 Core Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1: Total Exams */}
        <div className="glass-card p-5 rounded-2xl glass-card-hover flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Exams</span>
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
              <Calendar className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-white">{stats.totalExams}</span>
            <span className="text-xs text-slate-400 flex items-center gap-0.5">
              <span>Scheduled</span>
              <ArrowUpRight className="w-3 h-3 text-emerald-400" />
            </span>
          </div>
          <div className="mt-2 text-xs text-slate-500">Across 4 Campus Halls</div>
        </div>

        {/* Card 2: Assigned Invigilators */}
        <div className="glass-card p-5 rounded-2xl glass-card-hover flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Assigned Duties</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
              <UserCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-white">{stats.assignedInvigilators}</span>
            <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Active Staff</span>
            </span>
          </div>
          <div className="mt-2 text-xs text-slate-500">Out of {facultyList.length} Faculty Members</div>
        </div>

        {/* Card 3: Conflicts Detected */}
        <div className="glass-card p-5 rounded-2xl glass-card-hover flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Detected Conflicts</span>
            <div className={`p-2 rounded-xl ${stats.conflictCount > 0 ? 'bg-rose-500/10 text-rose-400' : 'bg-slate-800 text-slate-400'}`}>
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className={`text-3xl font-extrabold ${stats.conflictCount > 0 ? 'text-rose-400' : 'text-slate-100'}`}>
              {stats.conflictCount}
            </span>
            {stats.conflictCount > 0 ? (
              <button 
                onClick={onOpenConflicts}
                className="text-xs text-rose-400 hover:underline font-semibold flex items-center"
              >
                Fix Now <ChevronRight className="w-3 h-3" />
              </button>
            ) : (
              <span className="text-xs text-emerald-400 font-semibold">Zero Issues</span>
            )}
          </div>
          <div className="mt-2 text-xs text-slate-500">Timetable & Shortage Flags</div>
        </div>

        {/* Card 4: AI Efficiency Score */}
        <div className="glass-card p-5 rounded-2xl glass-card-hover flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">AI Efficiency Score</span>
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
              <Zap className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-emerald-400">{stats.efficiencyScore}%</span>
            <span className="text-xs text-cyan-400 font-semibold">Optimized</span>
          </div>
          {/* Mini progress bar */}
          <div className="mt-2 w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div 
              className="bg-gradient-to-r from-emerald-500 to-cyan-400 h-full rounded-full transition-all duration-500"
              style={{ width: `${stats.efficiencyScore}%` }}
            ></div>
          </div>
        </div>

      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Workload Distribution Chart (2 cols) */}
        <div className="lg:col-span-2 glass-card p-5 rounded-2xl flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                Workload Distribution (Duties per Faculty)
              </h3>
              <p className="text-xs text-slate-400">Assigned duties vs Maximum target capacity limit</p>
            </div>
            <button 
              onClick={() => onNavigateTab('faculty')}
              className="text-xs text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-1"
            >
              View Directory <ChevronRight className="w-3 h-3" />
            </button>
          </div>

          <div className="h-64 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={workloadChartData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} domain={[0, 6]} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }}
                  formatter={(value, name, item) => [`${value} duties (Max: ${item.payload.maxDuties})`, 'Current Duties']}
                  labelFormatter={(label, items) => items[0]?.payload?.fullTitle || label}
                />
                <Bar dataKey="duties" fill="#6366f1" radius={[6, 6, 0, 0]}>
                  {workloadChartData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.duties >= entry.maxDuties ? '#f43f5e' : entry.duties > 0 ? '#6366f1' : '#334155'} 
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          <div className="flex items-center justify-center gap-6 mt-2 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-indigo-500"></span>
              <span>Active Allocation</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-rose-500"></span>
              <span>Max Capacity Limit</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-slate-700"></span>
              <span>Unassigned (0 Duties)</span>
            </div>
          </div>
        </div>

        {/* Exam Allocation Status Pie (1 col) */}
        <div className="glass-card p-5 rounded-2xl flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-white mb-1">Allocation Status Breakdown</h3>
            <p className="text-xs text-slate-400">Exam staffing completeness</p>
          </div>

          <div className="h-52 w-full my-2 flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`pie-cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '10px' }}
                />
              </PieChart>
            </ResponsiveContainer>
            
            {/* Center Label */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-bold text-white">{stats.totalExams}</span>
              <span className="text-[10px] text-slate-400 font-semibold uppercase">Exams</span>
            </div>
          </div>

          <div className="space-y-2 text-xs">
            {pieData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></span>
                  <span className="text-slate-300 font-medium">{item.name}</span>
                </div>
                <span className="font-bold text-white">{item.value} exams</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Real-Time Alert & Action Feed */}
      <div className="glass-card p-5 rounded-2xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>Real-Time Alert Feed & Conflict Inspector</span>
            </h3>
            <p className="text-xs text-slate-400">Automated flags generated by constraint satisfaction engine</p>
          </div>
          {alertExams.length > 0 && (
            <button 
              onClick={onOpenConflicts}
              className="text-xs px-3 py-1.5 rounded-lg bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-600/30 font-semibold transition-all"
            >
              Open Conflict Matrix
            </button>
          )}
        </div>

        {alertExams.length === 0 ? (
          <div className="p-8 rounded-xl bg-emerald-500/5 border border-emerald-500/20 flex flex-col items-center justify-center text-center">
            <ShieldCheck className="w-10 h-10 text-emerald-400 mb-2" />
            <h4 className="text-sm font-bold text-emerald-300">All Schedules Fully Staffed & Compliant</h4>
            <p className="text-xs text-slate-400 mt-1 max-w-md">
              No teaching overlaps, room capacity shortages, or double bookings detected.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {alertExams.map((exam) => (
              <div 
                key={exam.id}
                className="p-4 rounded-xl bg-slate-900/80 border border-rose-500/30 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-rose-500/50 transition-all"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 text-xs font-bold rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">
                      {exam.status}
                    </span>
                    <span className="text-sm font-bold text-white">{exam.courseCode}: {exam.title}</span>
                  </div>
                  <div className="text-xs text-slate-400 flex flex-wrap items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-500" />
                      {exam.date} ({exam.timeSlot})
                    </span>
                    <span className="flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5 text-slate-500" />
                      {exam.room}
                    </span>
                  </div>
                  <p className="text-xs text-rose-300 font-medium">
                    ⚠️ {exam.conflictDetails}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => onSelectExam(exam)}
                    className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-800 text-slate-200 border border-slate-700 hover:bg-slate-700 transition-all"
                  >
                    View Details
                  </button>
                  <button
                    onClick={onOpenConflicts}
                    className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 text-white shadow-md shadow-indigo-600/30 hover:bg-indigo-500 transition-all"
                  >
                    Emergency Replacement
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { 
  Bot, 
  Sparkles, 
  CheckCircle2, 
  Loader2, 
  Cpu, 
  ShieldCheck, 
  BarChart3, 
  X,
  Zap
} from 'lucide-react';

export default function AllocationModal({ isOpen, onClose, onConfirmSolve }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSolving, setIsSolving] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [solverLogs, setSolverLogs] = useState([]);
  const [results, setResults] = useState(null);

  const steps = [
    { label: "Parsing Timetables & Room Capacities", desc: "Evaluating 8 faculty schedules & teaching lecture blocks..." },
    { label: "Formulating MIP Optimization Matrix", desc: "Applying hard constraints: zero overlaps, max duty bounds..." },
    { label: "Optimizing Workload Fairness Index", desc: "Balancing duty load across CS, EE, Physics & Math departments..." },
    { label: "Verifying Building Proximity & Room Travel", desc: "Selecting nearest office faculty for minimum transit delay..." }
  ];

  const handleStartSolve = () => {
    setIsSolving(true);
    setIsDone(false);
    setCurrentStep(0);
    setSolverLogs(["[OR-Tools] Initializing solver model v2.4..."]);

    // Step 1
    setTimeout(() => {
      setCurrentStep(1);
      setSolverLogs(prev => [...prev, "[Hard Constraints] 0 teaching timetable collisions detected in candidate set."]);
    }, 900);

    // Step 2
    setTimeout(() => {
      setCurrentStep(2);
      setSolverLogs(prev => [...prev, "[MIP Matrix] Simplex solver converging (Objective = 0.984)..."]);
    }, 1800);

    // Step 3
    setTimeout(() => {
      setCurrentStep(3);
      setSolverLogs(prev => [...prev, "[Proximity Solver] Building distance mapping verified."]);
    }, 2700);

    // Complete
    setTimeout(() => {
      setIsSolving(false);
      setIsDone(true);
      const res = onConfirmSolve();
      setResults(res);
      setSolverLogs(prev => [...prev, "SUCCESS: 100% duty slots allocated with 0 hard constraint violations."]);
    }, 3600);
  };

  useEffect(() => {
    if (isOpen) {
      handleStartSolve();
    } else {
      setIsSolving(false);
      setIsDone(false);
      setCurrentStep(0);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
              <Bot className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <span>AI Constraint Allocation Solver</span>
                <span className="px-2 py-0.5 text-[10px] uppercase tracking-wider font-bold rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                  Simulated MIP
                </span>
              </h3>
              <p className="text-xs text-slate-400">Automated invigilator optimization engine</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Solver Body */}
        <div className="my-6 space-y-5">
          
          {/* 4 Steps Indicator */}
          <div className="space-y-3">
            {steps.map((step, idx) => {
              const isCurrent = currentStep === idx && isSolving;
              const isPassed = currentStep > idx || isDone;

              return (
                <div 
                  key={idx}
                  className={`p-3.5 rounded-2xl border transition-all flex items-start gap-3 ${
                    isCurrent 
                      ? 'bg-indigo-600/10 border-indigo-500/50 text-indigo-200 shadow-md shadow-indigo-500/10'
                      : isPassed
                      ? 'bg-slate-800/40 border-slate-700/50 text-slate-300'
                      : 'bg-slate-900/40 border-slate-800/40 text-slate-500 opacity-60'
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {isPassed ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    ) : isCurrent ? (
                      <Loader2 className="w-5 h-5 text-indigo-400 animate-spin" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-slate-700 flex items-center justify-center text-[10px] font-bold">
                        {idx + 1}
                      </div>
                    )}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">{step.label}</h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Console Log Simulator Box */}
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-[11px] space-y-1 max-h-28 overflow-y-auto">
            {solverLogs.map((log, i) => (
              <div key={i} className="text-cyan-400/90 flex items-center gap-1.5">
                <span className="text-slate-600">&gt;</span>
                <span>{log}</span>
              </div>
            ))}
          </div>

          {/* Results Summary once completed */}
          {isDone && results && (
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 space-y-2 animate-in zoom-in-95 duration-200">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  <span>Allocation Complete!</span>
                </span>
                <span className="text-xs font-extrabold bg-emerald-500 text-slate-950 px-2.5 py-1 rounded-full">
                  {results.efficiencyScore}% Efficiency Score
                </span>
              </div>
              <p className="text-xs text-emerald-200/90">
                Successfully assigned <strong>{results.totalAssignedSlots}</strong> invigilation duties across <strong>{results.updatedExams.length}</strong> exam sessions with zero timetable overlaps.
              </p>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 transition-all cursor-pointer"
          >
            {isDone ? 'Close' : 'Cancel'}
          </button>
          
          {isDone && (
            <button
              onClick={onClose}
              className="px-5 py-2 text-xs font-bold rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-lg shadow-indigo-500/25 hover:scale-[1.02] transition-all cursor-pointer"
            >
              Apply Assignments & Close
            </button>
          )}
        </div>

      </div>
    </div>
  );
}

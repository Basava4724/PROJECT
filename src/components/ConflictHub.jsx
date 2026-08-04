import React, { useState } from 'react';
import { 
  AlertTriangle, 
  UserPlus, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  Sparkles, 
  ArrowRightLeft, 
  ShieldAlert, 
  X,
  UserCheck
} from 'lucide-react';
import { findEmergencySubstitutes } from '../utils/aiSolver';

export default function ConflictHub({ 
  exams, 
  facultyList, 
  onSwapFaculty, 
  onRunAllocation 
}) {
  const [selectedExamForSwap, setSelectedExamForSwap] = useState(null);
  const [problematicFacultyId, setProblematicFacultyId] = useState(null);
  const [substituteCandidates, setSubstituteCandidates] = useState([]);
  const [activeTabFilter, setActiveTabFilter] = useState('all');

  const conflictExams = exams.filter(e => e.hasConflict || e.status !== "Fully Assigned");

  const handleOpenSwapModal = (exam, problemFacultyId = null) => {
    setSelectedExamForSwap(exam);
    setProblematicFacultyId(problemFacultyId);
    
    // Call AI substitute ranker algorithm
    const ranked = findEmergencySubstitutes(exam, problemFacultyId, exams, facultyList);
    setSubstituteCandidates(ranked);
  };

  const handleExecuteSwap = (substituteFaculty) => {
    if (!selectedExamForSwap) return;
    
    onSwapFaculty(selectedExamForSwap.id, problematicFacultyId, substituteFaculty.id);
    setSelectedExamForSwap(null);
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="glass-card p-6 rounded-2xl border border-rose-500/20 bg-gradient-to-r from-rose-950/30 via-slate-900 to-indigo-950/30">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-semibold mb-2">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Active Conflict & Emergency Swap Hub</span>
            </div>
            <h2 className="text-xl font-bold text-white">
              Schedule Conflict Detection & Emergency Substitute Ranker
            </h2>
            <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
              Monitors teaching timetable overlaps, room capacity shortages, and double-booking errors. Uses AI substitute scoring to instantly replace invigilators.
            </p>
          </div>

          <button
            onClick={onRunAllocation}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 text-white font-bold text-xs shadow-lg shadow-indigo-500/25 hover:scale-[1.02] transition-all cursor-pointer shrink-0"
          >
            <Sparkles className="w-4 h-4 text-cyan-200" />
            <span>Auto-Fix All Conflicts</span>
          </button>
        </div>
      </div>

      {/* Conflict Table & Matrix */}
      <div className="glass-card p-5 rounded-2xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-white">Detected Schedule Conflicts</h3>
            <p className="text-xs text-slate-400">{conflictExams.length} active items requiring coordinator resolution</p>
          </div>
        </div>

        {conflictExams.length === 0 ? (
          <div className="p-10 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 text-center space-y-2">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
            <h4 className="text-base font-bold text-emerald-300">Zero Schedule Conflicts Detected</h4>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              All scheduled exams have verified invigilator assignments with zero timetable collisions or capacity violations.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  <th className="py-3 px-4">Exam / Course</th>
                  <th className="py-3 px-4">Date & Slot</th>
                  <th className="py-3 px-4">Room & Building</th>
                  <th className="py-3 px-4">Conflict Type</th>
                  <th className="py-3 px-4">Assigned Staff</th>
                  <th className="py-3 px-4 text-right">Emergency Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-xs">
                {conflictExams.map((exam) => (
                  <tr key={exam.id} className="hover:bg-slate-800/30 transition-all">
                    
                    {/* Course Code & Title */}
                    <td className="py-3 px-4">
                      <div className="font-bold text-white">{exam.courseCode}</div>
                      <div className="text-slate-400 text-[11px]">{exam.title}</div>
                    </td>

                    {/* Date & Slot */}
                    <td className="py-3 px-4 text-slate-300">
                      <div className="flex items-center gap-1 font-medium">
                        <Clock className="w-3.5 h-3.5 text-indigo-400" />
                        <span>{exam.date}</span>
                      </div>
                      <div className="text-slate-500 text-[11px]">{exam.timeSlot} ({exam.startTime})</div>
                    </td>

                    {/* Room */}
                    <td className="py-3 px-4 text-slate-300">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                        <span>{exam.room}</span>
                      </div>
                    </td>

                    {/* Conflict Badge */}
                    <td className="py-3 px-4">
                      <div className="space-y-1">
                        <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                          {exam.status}
                        </span>
                        <div className="text-[11px] text-rose-400 leading-snug">
                          {exam.conflictDetails}
                        </div>
                      </div>
                    </td>

                    {/* Staff */}
                    <td className="py-3 px-4 text-slate-300">
                      {exam.assignedFaculty && exam.assignedFaculty.length > 0 ? (
                        <div className="space-y-1">
                          {exam.assignedFaculty.map(af => (
                            <div key={af.facultyId} className="flex items-center gap-2">
                              <span className="font-medium text-slate-200">{af.name}</span>
                              <button 
                                onClick={() => handleOpenSwapModal(exam, af.facultyId)}
                                className="text-[10px] text-indigo-400 underline hover:text-indigo-300"
                              >
                                Replace
                              </button>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <span className="text-slate-500 italic">No invigilators assigned</span>
                      )}
                    </td>

                    {/* Action Button */}
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => handleOpenSwapModal(exam, exam.assignedFaculty[0]?.facultyId || null)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md shadow-indigo-600/30 transition-all cursor-pointer"
                      >
                        <UserPlus className="w-3.5 h-3.5" />
                        <span>Emergency Swap</span>
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Emergency Substitute Finder Modal */}
      {selectedExamForSwap && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-5">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-2xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
                  <ArrowRightLeft className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <span>AI Emergency Substitute Finder</span>
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                      Top 3 Ranked
                    </span>
                  </h3>
                  <p className="text-xs text-slate-400">
                    Finding optimal replacement for {selectedExamForSwap.courseCode} ({selectedExamForSwap.date} {selectedExamForSwap.timeSlot})
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setSelectedExamForSwap(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Exam Context Box */}
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-slate-500">Target Exam:</span>{' '}
                <strong className="text-white">{selectedExamForSwap.courseCode} - {selectedExamForSwap.title}</strong>
              </div>
              <div>
                <span className="text-slate-500">Location:</span>{' '}
                <span className="text-cyan-300 font-semibold">{selectedExamForSwap.room}</span>
              </div>
            </div>

            {/* Top 3 Candidates List */}
            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                AI Ranked Available Substitutes
              </h4>

              {substituteCandidates.length === 0 ? (
                <div className="p-6 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-center text-xs">
                  No available substitute faculty found without timetable conflicts for this slot.
                </div>
              ) : (
                substituteCandidates.map(({ faculty, matchScore, reasons }, idx) => (
                  <div 
                    key={faculty.id}
                    className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 hover:border-indigo-500/50 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-3">
                      <div className="relative shrink-0">
                        <img 
                          src={faculty.avatar} 
                          alt={faculty.name} 
                          className="w-11 h-11 rounded-xl object-cover border border-slate-600"
                        />
                        <span className="absolute -top-1.5 -left-1.5 w-5 h-5 rounded-full bg-indigo-600 text-white font-extrabold text-[10px] flex items-center justify-center border border-slate-900">
                          #{idx + 1}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h5 className="text-sm font-bold text-white">{faculty.name}</h5>
                          <span className="text-xs px-2 py-0.5 rounded bg-slate-700 text-slate-300">
                            {faculty.department}
                          </span>
                        </div>
                        
                        <p className="text-xs text-slate-300 leading-snug">
                          {reasons}
                        </p>

                        <div className="text-[11px] text-slate-400 flex items-center gap-3">
                          <span>Current Duties: <strong>{faculty.currentDuties}/{faculty.maxDuties}</strong></span>
                          <span>Office: <strong>{faculty.building}</strong></span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center sm:flex-col justify-between sm:justify-center gap-2 shrink-0">
                      <div className="text-center">
                        <span className="text-base font-extrabold text-emerald-400">{matchScore}%</span>
                        <div className="text-[10px] text-slate-400 font-semibold uppercase">Match Score</div>
                      </div>

                      <button
                        onClick={() => handleExecuteSwap(faculty)}
                        className="px-3.5 py-1.5 text-xs font-bold rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white shadow-md shadow-indigo-500/20 transition-all cursor-pointer"
                      >
                        Approve & Swap
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="pt-3 border-t border-slate-800 flex justify-end">
              <button
                onClick={() => setSelectedExamForSwap(null)}
                className="px-4 py-2 text-xs font-semibold rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

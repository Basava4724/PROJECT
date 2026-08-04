import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  Sparkles, 
  HelpCircle, 
  ArrowRightLeft,
  X,
  Building2
} from 'lucide-react';
import { ROOMS_LIST } from '../data/initialData';

export default function ExamSchedule({ 
  exams, 
  onSelectExam, 
  onOpenSwap, 
  onAddExam 
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New exam form state
  const [newCourseCode, setNewCourseCode] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newDept, setNewDept] = useState('Computer Science');
  const [newDate, setNewDate] = useState('2026-08-12');
  const [newTimeSlot, setNewTimeSlot] = useState('Morning');
  const [newRoom, setNewRoom] = useState(ROOMS_LIST[0].name);
  const [newStudents, setNewStudents] = useState(60);
  const [newInvigilators, setNewInvigilators] = useState(1);

  const filteredExams = exams.filter(e => {
    const matchesSearch = 
      e.courseCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.room.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'ALL' || e.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleCreateExam = (e) => {
    e.preventDefault();
    if (!newCourseCode || !newTitle) return;

    const selectedRoomObj = ROOMS_LIST.find(r => r.name === newRoom) || ROOMS_LIST[0];

    const examData = {
      id: `EXAM-${Math.floor(100 + Math.random() * 900)}`,
      courseCode: newCourseCode,
      title: newTitle,
      department: newDept,
      date: newDate,
      timeSlot: newTimeSlot,
      startTime: newTimeSlot === 'Morning' ? '09:00' : newTimeSlot === 'Afternoon' ? '14:00' : '18:00',
      endTime: newTimeSlot === 'Morning' ? '12:00' : newTimeSlot === 'Afternoon' ? '17:00' : '20:00',
      room: selectedRoomObj.name,
      building: selectedRoomObj.building,
      roomCapacity: selectedRoomObj.capacity,
      enrolledStudents: parseInt(newStudents),
      requiredInvigilators: parseInt(newInvigilators),
      assignedFaculty: [],
      status: 'Unassigned',
      hasConflict: true,
      conflictDetails: 'Newly added exam - unassigned invigilators.'
    };

    onAddExam(examData);
    setIsAddModalOpen(false);
    setNewCourseCode('');
    setNewTitle('');
  };

  return (
    <div className="space-y-6">
      
      {/* Top Filter & Search Bar */}
      <div className="glass-card p-4 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Search */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input 
            type="text" 
            placeholder="Search by course code, title, or room..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl bg-slate-900/90 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all"
          />
        </div>

        {/* Filters & Actions */}
        <div className="flex items-center gap-3 flex-wrap">
          
          <div className="flex items-center gap-1 bg-slate-900/80 p-1 rounded-xl border border-slate-800 text-xs">
            <Filter className="w-3.5 h-3.5 text-slate-400 ml-2" />
            {['ALL', 'Fully Assigned', 'Partially Assigned', 'Conflict', 'Unassigned'].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  statusFilter === st 
                    ? 'bg-indigo-600 text-white' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md shadow-indigo-600/30 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Exam Session</span>
          </button>

        </div>
      </div>

      {/* Table Container */}
      <div className="glass-card p-5 rounded-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-4">Course & Title</th>
                <th className="py-3 px-4">Date & Time Slot</th>
                <th className="py-3 px-4">Room & Capacity</th>
                <th className="py-3 px-4">Required Staff</th>
                <th className="py-3 px-4">Assigned Invigilators (AI Confidence)</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-xs">
              {filteredExams.map((exam) => (
                <tr key={exam.id} className="hover:bg-slate-800/30 transition-all">
                  
                  {/* Course info */}
                  <td className="py-4 px-4">
                    <div className="font-bold text-white text-sm">{exam.courseCode}</div>
                    <div className="text-slate-400 text-xs">{exam.title}</div>
                    <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-medium rounded bg-slate-800 text-slate-300">
                      {exam.department}
                    </span>
                  </td>

                  {/* Date & Slot */}
                  <td className="py-4 px-4 text-slate-300">
                    <div className="flex items-center gap-1.5 font-medium">
                      <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                      <span>{exam.date}</span>
                    </div>
                    <div className="flex items-center gap-1 text-slate-500 text-[11px] mt-0.5">
                      <Clock className="w-3 h-3 text-slate-500" />
                      <span>{exam.timeSlot} ({exam.startTime} - {exam.endTime})</span>
                    </div>
                  </td>

                  {/* Room & Capacity */}
                  <td className="py-4 px-4 text-slate-300">
                    <div className="flex items-center gap-1.5 font-medium">
                      <Building2 className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{exam.room}</span>
                    </div>
                    <div className="text-slate-400 text-[11px] mt-0.5">
                      Students: <strong>{exam.enrolledStudents}</strong> / {exam.roomCapacity} cap
                    </div>
                  </td>

                  {/* Required Invigilators */}
                  <td className="py-4 px-4 text-slate-300">
                    <div className="flex items-center gap-1 font-bold">
                      <Users className="w-4 h-4 text-indigo-400" />
                      <span>{exam.assignedFaculty.length} / {exam.requiredInvigilators}</span>
                    </div>
                  </td>

                  {/* Assigned Invigilators with AI Transparency */}
                  <td className="py-4 px-4">
                    {exam.assignedFaculty && exam.assignedFaculty.length > 0 ? (
                      <div className="space-y-1.5">
                        {exam.assignedFaculty.map((af) => (
                          <div 
                            key={af.facultyId} 
                            onClick={() => onSelectExam(exam)}
                            className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700/70 hover:border-indigo-500/50 cursor-pointer transition-all group mr-2 mb-1"
                            title="Click to view AI reasoning & confidence score"
                          >
                            <span className="font-semibold text-slate-200 text-xs">{af.name}</span>
                            <span className="text-[10px] font-extrabold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                              <Sparkles className="w-2.5 h-2.5" />
                              {af.confidence}%
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <span className="text-rose-400 font-semibold text-xs flex items-center gap-1">
                        ⚠️ Unassigned
                      </span>
                    )}
                  </td>

                  {/* Action buttons */}
                  <td className="py-4 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => onSelectExam(exam)}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all flex items-center gap-1"
                      >
                        <HelpCircle className="w-3.5 h-3.5 text-indigo-400" />
                        <span>AI Reasoning</span>
                      </button>

                      <button
                        onClick={() => onOpenSwap(exam)}
                        className="px-2.5 py-1.5 rounded-lg bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-600/30 text-xs font-semibold transition-all flex items-center gap-1"
                      >
                        <ArrowRightLeft className="w-3.5 h-3.5" />
                        <span>Emergency Swap</span>
                      </button>
                    </div>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Exam Session Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white">Add New Exam Session</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateExam} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Course Code</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="e.g. CS404"
                    value={newCourseCode}
                    onChange={e => setNewCourseCode(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Course Title</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="e.g. Cloud Security"
                    value={newTitle}
                    onChange={e => setNewTitle(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Date</label>
                  <input 
                    type="date" 
                    value={newDate}
                    onChange={e => setNewDate(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Time Slot</label>
                  <select 
                    value={newTimeSlot}
                    onChange={e => setNewTimeSlot(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white"
                  >
                    <option value="Morning">Morning (09:00 - 12:00)</option>
                    <option value="Afternoon">Afternoon (14:00 - 17:00)</option>
                    <option value="Evening">Evening (18:00 - 21:00)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Exam Hall / Room</label>
                <select 
                  value={newRoom}
                  onChange={e => setNewRoom(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white"
                >
                  {ROOMS_LIST.map(r => (
                    <option key={r.name} value={r.name}>{r.name} (Cap: {r.capacity})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Enrolled Students</label>
                  <input 
                    type="number" 
                    min="1"
                    value={newStudents}
                    onChange={e => setNewStudents(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Required Invigilators</label>
                  <input 
                    type="number" 
                    min="1"
                    max="5"
                    value={newInvigilators}
                    onChange={e => setNewInvigilators(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end gap-2">
                <button 
                  type="button" 
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-bold"
                >
                  Create & Schedule Exam
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

import React, { useState } from 'react';
import {
  Users,
  Search,
  Building2,
  Mail,
  Phone,
  Calendar,
  Plus,
  CheckCircle2,
  XCircle,
  X,
  Sparkles,
  Trash2,
  AlertTriangle
} from 'lucide-react';

export default function FacultyDirectory({
  facultyList,
  onToggleAvailability,
  onAddFaculty,
  onDeleteFaculty
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [deptFilter, setDeptFilter] = useState('ALL');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [facultyToDelete, setFacultyToDelete] = useState(null);

  // Form state for adding faculty
  const [name, setName] = useState('');
  const [department, setDepartment] = useState('Computer Science');
  const [role, setRole] = useState('Assistant Professor');
  const [building, setBuilding] = useState('Turing Hall (Block A)');
  const [maxDuties, setMaxDuties] = useState(4);

  const filteredFaculty = facultyList.filter(f => {
    const matchesSearch =
      f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.building.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDept = deptFilter === 'ALL' || f.department === deptFilter;
    return matchesSearch && matchesDept;
  });

  const handleCreateFaculty = (e) => {
    e.preventDefault();
    if (!name) return;

    const newFaculty = {
      id: `FAC-${Math.floor(100 + Math.random() * 900)}`,
      name,
      role,
      department,
      email: `${name.toLowerCase().replace(/\s+/g, '.')}@univ.edu`,
      phone: "+1 (555) 123-4567",
      building,
      maxDuties: parseInt(maxDuties),
      currentDuties: 0,
      availability: { Morning: true, Afternoon: true, Evening: true },
      teachingTimetable: [],
      expertise: ["General"],
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
    };

    onAddFaculty(newFaculty);
    setIsAddModalOpen(false);
    setName('');
  };

  const handleConfirmDelete = () => {
    if (facultyToDelete) {
      onDeleteFaculty(facultyToDelete.id);
      setFacultyToDelete(null);
    }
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
            placeholder="Search faculty by name, department, or office building..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl bg-slate-900/90 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all"
          />
        </div>

        {/* Filters & Actions */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-1 bg-slate-900/80 p-1 rounded-xl border border-slate-800 text-xs">
            {['ALL', 'Computer Science', 'Electrical Eng.', 'Mathematics', 'Physics'].map((dept) => (
              <button
                key={dept}
                onClick={() => setDeptFilter(dept)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${deptFilter === dept
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
                  }`}
              >
                {dept === 'ALL' ? 'All Depts' : dept}
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md shadow-indigo-600/30 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Faculty</span>
          </button>
        </div>
      </div>

      {/* Directory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredFaculty.map((faculty) => {
          const isAtMax = faculty.currentDuties >= faculty.maxDuties;
          return (
            <div
              key={faculty.id}
              className="glass-card p-5 rounded-2xl glass-card-hover flex flex-col justify-between space-y-4 relative group"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={faculty.avatar}
                      alt={faculty.name}
                      className="w-12 h-12 rounded-2xl object-cover border border-slate-700 shadow-md"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h4 className="text-sm font-bold text-white leading-tight">{faculty.name}</h4>
                      </div>
                      <p className="text-xs text-indigo-400 font-medium">{faculty.role}</p>
                      <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-semibold rounded bg-slate-800 text-slate-300">
                        {faculty.department}
                      </span>
                    </div>
                  </div>

                  {/* Delete Button & Duty Load Badge */}
                  <div className="flex flex-col items-end gap-2">
                    <button
                      onClick={() => setFacultyToDelete(faculty)}
                      className="p-1.5 rounded-lg bg-slate-800/80 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 border border-slate-700 hover:border-rose-500/30 transition-all cursor-pointer"
                      title="Delete Faculty Member"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>

                    <div className={`px-2.5 py-1 rounded-xl text-xs font-extrabold border ${isAtMax
                      ? 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                      : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                      }`}>
                      {faculty.currentDuties} / {faculty.maxDuties}
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800 space-y-1.5 text-xs text-slate-400">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    <span className="truncate">{faculty.building}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    <span className="truncate">{faculty.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    <span className="truncate">{faculty.phone}</span>
                  </div>
                </div>
              </div>

              {/* Shift Availability Toggles */}
              <div className="pt-3 border-t border-slate-800 space-y-2">
                <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center justify-between">
                  <span>Shift Availability Toggles</span>
                </div>

                <div className="grid grid-cols-3 gap-1.5">
                  {['Morning', 'Afternoon', 'Evening'].map((slot) => {
                    const available = faculty.availability[slot];
                    return (
                      <button
                        key={slot}
                        onClick={() => onToggleAvailability(faculty.id, slot)}
                        className={`px-2 py-1 rounded-lg text-[11px] font-bold transition-all flex items-center justify-center gap-1 cursor-pointer border ${available
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20'
                          : 'bg-slate-900 text-slate-500 border-slate-800 hover:text-slate-400'
                          }`}
                      >
                        {available ? (
                          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        ) : (
                          <XCircle className="w-3 h-3 text-slate-600" />
                        )}
                        <span>{slot}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>
          );
        })}
      </div>

      {/* Delete Confirmation Modal */}
      {facultyToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-sm bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4 text-center">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6 animate-bounce" />
            </div>

            <div className="space-y-1">
              <h3 className="text-base font-bold text-white">Delete Faculty Member?</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Are you sure you want to remove <strong>{facultyToDelete.name}</strong> from the university faculty directory?
              </p>
            </div>

            <div className="pt-2 flex items-center justify-center gap-3">
              <button
                onClick={() => setFacultyToDelete(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold shadow-lg shadow-rose-600/30 hover:bg-rose-500"
              >
                Yes, Delete Faculty
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Faculty Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">

            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white">Add Faculty Member</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateFaculty} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dr. Arthur Pendelton"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Department</label>
                  <select
                    value={department}
                    onChange={e => setDepartment(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white"
                  >
                    <option value="Computer Science">Computer Science</option>
                    <option value="Electrical Eng.">Electrical Eng.</option>
                    <option value="Mathematics">Mathematics</option>
                    <option value="Physics">Physics</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Role / Title</label>
                  <input
                    type="text"
                    value={role}
                    onChange={e => setRole(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Office Building</label>
                  <select
                    value={building}
                    onChange={e => setBuilding(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white"
                  >
                    <option value="Turing Hall (Block A)">Turing Hall (Block A)</option>
                    <option value="Euler Building (Block B)">Euler Building (Block B)</option>
                    <option value="Tesla Complex (Block C)">Tesla Complex (Block C)</option>
                    <option value="Curie Lab (Block D)">Curie Lab (Block D)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Max Weekly Duties</label>
                  <input
                    type="number"
                    min="1"
                    max="6"
                    value={maxDuties}
                    onChange={e => setMaxDuties(e.target.value)}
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
                  Save Faculty
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

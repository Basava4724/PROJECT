import React, { useState } from 'react';
import { 
  UserCheck, 
  Mail, 
  Lock, 
  ArrowRight, 
  KeyRound, 
  ChevronLeft,
  Building2,
  Users,
  X,
  Send,
  CheckCircle2
} from 'lucide-react';

export default function FacultyLoginPage({ facultyList, onLogin, onBackToRoleSelection, onSwitchToCoordinator }) {
  const [selectedFacultyId, setSelectedFacultyId] = useState(facultyList[0]?.id || 'FAC-101');
  const [password, setPassword] = useState('••••••••••••');
  
  // Forgot password modal state
  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetSuccess, setResetSuccess] = useState(false);

  const selectedFaculty = facultyList.find(f => f.id === selectedFacultyId) || facultyList[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin({
      role: 'faculty',
      id: selectedFaculty.id,
      name: selectedFaculty.name,
      title: selectedFaculty.role,
      email: selectedFaculty.email,
      department: selectedFaculty.department,
      building: selectedFaculty.building,
      avatar: selectedFaculty.avatar
    });
  };

  const handleQuickFacultyLogin = (facObj) => {
    onLogin({
      role: 'faculty',
      id: facObj.id,
      name: facObj.name,
      title: facObj.role,
      email: facObj.email,
      department: facObj.department,
      building: facObj.building,
      avatar: facObj.avatar
    });
  };

  const handleSendResetLink = (e) => {
    e.preventDefault();
    setResetSuccess(true);
    setTimeout(() => {
      setResetSuccess(false);
      setIsForgotModalOpen(false);
      setResetEmail('');
    }, 3500);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center items-center p-4 relative overflow-hidden font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Ambient background blur */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-600/15 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="w-full max-w-md space-y-6 relative z-10">
        
        {/* Back Link */}
        <button
          onClick={onBackToRoleSelection}
          className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-all mb-2"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Portal Selection</span>
        </button>

        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-600 to-indigo-500 text-white shadow-xl shadow-cyan-500/25 mb-1">
            <UserCheck className="w-7 h-7" />
          </div>
          <div className="inline-block px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-bold uppercase tracking-wider">
            Faculty Member Portal
          </div>
          <h1 className="text-2xl font-extrabold text-white">
            Invigili<span className="text-cyan-400">AI</span> Faculty Access
          </h1>
          <p className="text-xs text-slate-400 max-w-xs mx-auto">
            View assigned exam duties, check office proximity, and submit shift swap requests.
          </p>
        </div>

        {/* Login Card */}
        <div className="glass-panel p-7 rounded-3xl border border-cyan-500/20 shadow-2xl space-y-5">
          
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Faculty Profile Selection */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Select Your Faculty Profile
              </label>
              <select
                value={selectedFacultyId}
                onChange={e => setSelectedFacultyId(e.target.value)}
                className="w-full p-3 rounded-xl bg-slate-950/90 border border-slate-800 text-white text-xs focus:outline-none focus:border-cyan-500 transition-all"
              >
                {facultyList.map(f => (
                  <option key={f.id} value={f.id}>
                    {f.name} ({f.department})
                  </option>
                ))}
              </select>
            </div>

            {/* Selected Profile Card Preview */}
            {selectedFaculty && (
              <div className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center gap-3">
                <img 
                  src={selectedFaculty.avatar} 
                  alt={selectedFaculty.name} 
                  className="w-10 h-10 rounded-xl object-cover border border-slate-700"
                />
                <div className="text-xs space-y-0.5">
                  <div className="font-bold text-white">{selectedFaculty.name}</div>
                  <div className="text-slate-400 text-[11px]">{selectedFaculty.role} • {selectedFaculty.department}</div>
                </div>
              </div>
            )}

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-slate-300">
                  Password
                </label>
                <button 
                  type="button"
                  onClick={() => setIsForgotModalOpen(true)} 
                  className="text-[11px] text-cyan-400 hover:underline cursor-pointer font-semibold"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950/90 border border-slate-800 text-white text-xs focus:outline-none focus:border-cyan-500 transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-600 via-indigo-600 to-indigo-500 text-white font-bold text-xs shadow-lg shadow-cyan-600/25 hover:scale-[1.01] transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              <span>Sign In as {selectedFaculty?.name.split(' ')[1] || 'Faculty'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Demo Sign-Ins */}
          <div className="pt-4 border-t border-slate-800 space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 text-center">
              ⚡ Instant Faculty Demo Sign-Ins
            </div>

            <div className="grid grid-cols-2 gap-2">
              {facultyList.slice(0, 4).map(fac => (
                <button
                  key={fac.id}
                  type="button"
                  onClick={() => handleQuickFacultyLogin(fac)}
                  className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-cyan-500/40 text-xs text-left transition-all cursor-pointer flex items-center gap-2"
                >
                  <img src={fac.avatar} alt={fac.name} className="w-6 h-6 rounded-full object-cover shrink-0" />
                  <div className="truncate">
                    <div className="font-bold text-white text-[11px] truncate">{fac.name.split(' ')[1] || fac.name}</div>
                    <div className="text-[10px] text-slate-400 truncate">{fac.department}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="text-center pt-2">
            <button
              onClick={onSwitchToCoordinator}
              className="text-xs text-slate-400 hover:text-cyan-400 underline font-medium"
            >
              Are you an Exam Coordinator? Switch to Coordinator Login &rarr;
            </button>
          </div>

        </div>

      </div>

      {/* Forgot Password Modal */}
      {isForgotModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-sm bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Reset Faculty Password</h3>
              <button onClick={() => setIsForgotModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {resetSuccess ? (
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto animate-bounce" />
                <h4 className="text-sm font-bold">Password Reset Link Sent!</h4>
                <p className="text-xs opacity-90">
                  Instructions have been sent to your university email address.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSendResetLink} className="space-y-4 text-xs">
                <p className="text-slate-400 leading-relaxed">
                  Enter your faculty email address or Employee ID to receive a password reset link.
                </p>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">University Email / ID</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. r.vance@univ.edu or FAC-101"
                      value={resetEmail}
                      onChange={e => setResetEmail(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white"
                    />
                  </div>
                </div>

                <div className="pt-2 flex justify-end gap-2">
                  <button 
                    type="button" 
                    onClick={() => setIsForgotModalOpen(false)}
                    className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-semibold"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Reset Link</span>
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

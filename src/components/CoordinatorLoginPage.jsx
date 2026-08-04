import React, { useState } from 'react';
import { 
  SlidersHorizontal, 
  ShieldCheck, 
  Mail, 
  Lock, 
  ArrowRight, 
  Bot, 
  KeyRound, 
  ChevronLeft,
  Sparkles,
  X,
  Send,
  CheckCircle2
} from 'lucide-react';

export default function CoordinatorLoginPage({ onLogin, onBackToRoleSelection, onSwitchToFaculty }) {
  const [email, setEmail] = useState('coordinator@univ.edu');
  const [password, setPassword] = useState('••••••••••••');

  // Forgot Password state
  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetSuccess, setResetSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin({
      role: 'admin',
      name: 'Dr. Arthur Pendelton',
      title: 'Chief Exam Coordinator',
      email: email || 'coordinator@univ.edu',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80'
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
      
      {/* Glow ambient background */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/15 rounded-full blur-[140px] pointer-events-none"></div>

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
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-600 to-indigo-400 text-white shadow-xl shadow-indigo-500/25 mb-1">
            <SlidersHorizontal className="w-7 h-7" />
          </div>
          <div className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase tracking-wider">
            Exam Coordinator Portal
          </div>
          <h1 className="text-2xl font-extrabold text-white">
            Invigili<span className="text-indigo-400">AI</span> Admin Access
          </h1>
          <p className="text-xs text-slate-400 max-w-xs mx-auto">
            Authorized sign-in for schedule management, auto-allocation engine & emergency swaps.
          </p>
        </div>

        {/* Login Card */}
        <div className="glass-panel p-7 rounded-3xl border border-indigo-500/20 shadow-2xl space-y-5">
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Coordinator Email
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

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-slate-300">
                  Password
                </label>
                <button 
                  type="button"
                  onClick={() => setIsForgotModalOpen(true)}
                  className="text-[11px] text-indigo-400 hover:underline cursor-pointer font-semibold"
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
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950/90 border border-slate-800 text-white text-xs focus:outline-none focus:border-indigo-500 transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-indigo-400 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 hover:scale-[1.01] transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              <span>Sign In as Coordinator</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Demo Login */}
          <div className="pt-4 border-t border-slate-800 space-y-2">
            <button
              type="button"
              onClick={handleSubmit}
              className="w-full p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/30 hover:bg-indigo-500/20 text-xs text-indigo-300 font-bold flex items-center justify-between transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-indigo-400" />
                <span>⚡ 1-Click Instant Coordinator Demo Login</span>
              </div>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="text-center pt-2">
            <button
              onClick={onSwitchToFaculty}
              className="text-xs text-slate-400 hover:text-indigo-400 underline font-medium"
            >
              Are you a faculty member? Switch to Faculty Login &rarr;
            </button>
          </div>

        </div>

      </div>

      {/* Forgot Password Modal */}
      {isForgotModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-sm bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-base font-bold text-white">Reset Coordinator Password</h3>
              <button onClick={() => setIsForgotModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {resetSuccess ? (
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto animate-bounce" />
                <h4 className="text-sm font-bold">Reset Instructions Sent!</h4>
                <p className="text-xs opacity-90">
                  Password reset link sent to your admin email address.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSendResetLink} className="space-y-4 text-xs">
                <p className="text-slate-400 leading-relaxed">
                  Enter your coordinator administrative email to receive a password reset link.
                </p>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Coordinator Email</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                    <input 
                      type="email" 
                      required
                      placeholder="coordinator@univ.edu"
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
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold flex items-center gap-1.5"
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

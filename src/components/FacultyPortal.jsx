import React, { useState } from 'react';
import { 
  UserCheck, 
  Calendar, 
  Clock, 
  MapPin, 
  Building2, 
  CheckCircle2, 
  ArrowRightLeft, 
  XCircle, 
  Sparkles, 
  Send,
  X,
  ShieldCheck,
  Smartphone,
  User,
  Mail,
  Phone,
  Lock,
  Key,
  Save,
  Check
} from 'lucide-react';

export default function FacultyPortal({ 
  currentUser,
  facultyList, 
  exams, 
  activeTab,
  setActiveTab,
  onToggleAvailability,
  onRequestSwap,
  notifications = [],
  onUpdateFacultyProfile
}) {
  // Determine logged-in faculty details dynamically from currentUser
  const currentFaculty = facultyList.find(f => f.id === currentUser?.id) || facultyList[0]; 
  
  const [internalTab, setInternalTab] = useState('my-duties'); // 'my-duties' | 'availability' | 'account'
  const [selectedDutyForSwap, setSelectedDutyForSwap] = useState(null);
  const [swapReason, setSwapReason] = useState('');
  const [swapSuccessMsg, setSwapSuccessMsg] = useState(null);

  // Account management form state
  const [profileName, setProfileName] = useState(currentFaculty.name);
  const [profileEmail, setProfileEmail] = useState(currentFaculty.email);
  const [profilePhone, setProfilePhone] = useState(currentFaculty.phone || '+1 (555) 234-8901');
  const [profileBuilding, setProfileBuilding] = useState(currentFaculty.building);
  
  // Password change state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [accountSuccessMsg, setAccountSuccessMsg] = useState(null);

  // Find assigned exams for current faculty member
  const myDuties = exams.filter(exam => 
    exam.assignedFaculty.some(af => af.facultyId === currentFaculty.id)
  );

  const handleSendSwapRequest = (e) => {
    e.preventDefault();
    if (!selectedDutyForSwap) return;

    onRequestSwap(selectedDutyForSwap.id, currentFaculty.id, swapReason);
    setSwapSuccessMsg(`Emergency swap request for ${selectedDutyForSwap.courseCode} submitted to Exam Coordinator.`);
    setSelectedDutyForSwap(null);
    setSwapReason('');
    
    setTimeout(() => {
      setSwapSuccessMsg(null);
    }, 4500);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (onUpdateFacultyProfile) {
      onUpdateFacultyProfile(currentFaculty.id, {
        name: profileName,
        email: profileEmail,
        phone: profilePhone,
        building: profileBuilding
      });
    }
    setAccountSuccessMsg("Account profile details updated successfully!");
    setTimeout(() => setAccountSuccessMsg(null), 4000);
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      alert("New passwords do not match!");
      return;
    }
    setAccountSuccessMsg("Password changed successfully!");
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setTimeout(() => setAccountSuccessMsg(null), 4000);
  };

  return (
    <div className="space-y-6">
      
      {/* Profile Header */}
      <div className="glass-card p-6 rounded-2xl border border-indigo-500/20 bg-gradient-to-r from-indigo-950/40 via-slate-900 to-cyan-950/40">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img 
              src={currentFaculty.avatar} 
              alt={currentFaculty.name}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-indigo-500/40 shadow-xl"
            />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-white">{currentFaculty.name}</h2>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  {currentFaculty.role}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {currentFaculty.department} • Office: <strong className="text-slate-200">{currentFaculty.building}</strong>
              </p>
              <div className="flex items-center gap-4 text-xs text-slate-300 mt-2">
                <span>Employee ID: <strong className="text-indigo-400 font-mono">{currentFaculty.id}</strong></span>
                <span>Assigned Duties: <strong className="text-emerald-400">{myDuties.length} / {currentFaculty.maxDuties}</strong></span>
              </div>
            </div>
          </div>

          {/* Dedicated Faculty View Tabs */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => { setInternalTab('my-duties'); if (setActiveTab) setActiveTab('my-duties'); }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                internalTab === 'my-duties'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
              }`}
            >
              My Assigned Duties ({myDuties.length})
            </button>

            <button
              onClick={() => { setInternalTab('availability'); if (setActiveTab) setActiveTab('availability'); }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                internalTab === 'availability'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
              }`}
            >
              My Availability
            </button>

            <button
              onClick={() => { setInternalTab('account'); }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                internalTab === 'account'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>Account Settings</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Notification Push Banner Alert */}
      {notifications.length > 0 && (
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold flex items-start gap-3 shadow-lg animate-in slide-in-from-top-2">
          <Smartphone className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="flex-1 space-y-1">
            <div className="flex items-center justify-between font-bold text-amber-200">
              <span>📱 Mobile Push Alert: Admin & Emergency Swap Notification</span>
              <span className="text-[10px] text-amber-400">{notifications[0].time}</span>
            </div>
            <p className="text-[11px] text-amber-300/90 leading-snug">
              {notifications[0].message}
            </p>
          </div>
        </div>
      )}

      {swapSuccessMsg && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center justify-between animate-in zoom-in-95">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>{swapSuccessMsg}</span>
          </div>
        </div>
      )}

      {accountSuccessMsg && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center justify-between animate-in zoom-in-95">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>{accountSuccessMsg}</span>
          </div>
        </div>
      )}

      {/* Tab Content Router */}
      {internalTab === 'my-duties' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-indigo-400" />
              <span>Your Assigned Invigilation Duties</span>
            </h3>
            <span className="text-xs text-slate-400">
              Logged in as: <strong>{currentFaculty.name}</strong>
            </span>
          </div>

          {myDuties.length === 0 ? (
            <div className="p-10 rounded-2xl bg-slate-900/60 border border-slate-800 text-center space-y-2">
              <ShieldCheck className="w-10 h-10 text-slate-600 mx-auto" />
              <h4 className="text-sm font-bold text-slate-300">No Invigilation Duties Assigned Yet</h4>
              <p className="text-xs text-slate-400 max-w-md mx-auto">
                You currently have 0 exam invigilations. Check back when the Exam Coordinator runs auto-allocation.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {myDuties.map((exam) => {
                const myAssignmentInfo = exam.assignedFaculty.find(af => af.facultyId === currentFaculty.id);
                return (
                  <div key={exam.id} className="glass-card p-5 rounded-2xl space-y-4 relative overflow-hidden flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                            {exam.courseCode}
                          </span>
                          <h4 className="text-base font-bold text-white mt-1">{exam.title}</h4>
                          <p className="text-xs text-slate-400">{exam.department}</p>
                        </div>

                        <span className="px-2.5 py-1 rounded-full text-xs font-extrabold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                          Confirmed
                        </span>
                      </div>

                      <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2 text-xs">
                        <div className="flex items-center justify-between text-slate-300">
                          <span className="flex items-center gap-1.5 text-slate-400">
                            <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                            Date & Slot:
                          </span>
                          <span className="font-bold">{exam.date} ({exam.timeSlot})</span>
                        </div>

                        <div className="flex items-center justify-between text-slate-300">
                          <span className="flex items-center gap-1.5 text-slate-400">
                            <Clock className="w-3.5 h-3.5 text-indigo-400" />
                            Exam Time:
                          </span>
                          <span>{exam.startTime} - {exam.endTime}</span>
                        </div>

                        <div className="flex items-center justify-between text-slate-300">
                          <span className="flex items-center gap-1.5 text-slate-400">
                            <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                            Assigned Hall:
                          </span>
                          <span className="font-bold text-cyan-300">{exam.room}</span>
                        </div>
                      </div>

                      {/* AI Reasoning card */}
                      {myAssignmentInfo && (
                        <div className="p-3 rounded-xl bg-indigo-950/30 border border-indigo-500/20 text-xs">
                          <div className="flex items-center justify-between font-bold text-indigo-300 mb-1">
                            <span className="flex items-center gap-1">
                              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                              AI Proximity & Workload Score:
                            </span>
                            <span className="text-emerald-400">{myAssignmentInfo.confidence}% Match</span>
                          </div>
                          <p className="text-[11px] text-slate-400 leading-snug">
                            {myAssignmentInfo.reasoning}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-end pt-2 border-t border-slate-800/80">
                      <button
                        onClick={() => setSelectedDutyForSwap(exam)}
                        className="px-3.5 py-2 text-xs font-bold rounded-xl bg-slate-800 hover:bg-slate-700 text-rose-300 border border-rose-500/30 transition-all flex items-center gap-1.5 cursor-pointer"
                      >
                        <ArrowRightLeft className="w-3.5 h-3.5" />
                        <span>Request Duty Swap</span>
                      </button>
                    </div>

                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {internalTab === 'availability' && (
        <div className="glass-card p-5 rounded-2xl space-y-4">
          <h3 className="text-base font-bold text-white">Manage Your Shift Availability</h3>
          <p className="text-xs text-slate-400">
            Toggle your availability for Morning, Afternoon, or Evening shifts. The AI allocation engine strictly avoids scheduling you during unavailable shifts.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            {['Morning', 'Afternoon', 'Evening'].map((slot) => {
              const available = currentFaculty.availability[slot];
              return (
                <div 
                  key={slot}
                  className={`p-5 rounded-2xl border transition-all flex flex-col justify-between space-y-4 ${
                    available 
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                      : 'bg-slate-900 border-slate-800 text-slate-500'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-sm font-bold">{slot} Shift</h4>
                      {available ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <XCircle className="w-4 h-4 text-slate-600" />
                      )}
                    </div>
                    <p className="text-[11px] opacity-80">
                      {slot === 'Morning' ? '09:00 AM - 12:00 PM' : slot === 'Afternoon' ? '02:00 PM - 05:00 PM' : '06:00 PM - 09:00 PM'}
                    </p>
                  </div>

                  <button
                    onClick={() => onToggleAvailability(currentFaculty.id, slot)}
                    className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      available
                        ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-md shadow-emerald-500/20'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {available ? 'Marked Available ✅' : 'Marked Unavailable ❌'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Account & Profile Management Tab */}
      {internalTab === 'account' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Profile Details Edit Card */}
          <div className="glass-card p-6 rounded-2xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <User className="w-5 h-5 text-indigo-400" />
              <span>Personal Profile & Contact Info</span>
            </h3>
            <p className="text-xs text-slate-400">
              Update your contact details, phone number, and campus office location.
            </p>

            <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Faculty Employee ID</label>
                <input 
                  type="text" 
                  disabled
                  value={currentFaculty.id}
                  className="w-full p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-indigo-400 font-mono font-bold cursor-not-allowed"
                />
              </div>

              <div>
                <label className="block text-slate-300 mb-1 font-semibold">Full Name</label>
                <input 
                  type="text" 
                  required
                  value={profileName}
                  onChange={e => setProfileName(e.target.value)}
                  className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1 font-semibold">Email Address</label>
                  <input 
                    type="email" 
                    required
                    value={profileEmail}
                    onChange={e => setProfileEmail(e.target.value)}
                    className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1 font-semibold">Phone Number</label>
                  <input 
                    type="text" 
                    required
                    value={profilePhone}
                    onChange={e => setProfilePhone(e.target.value)}
                    className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 mb-1 font-semibold">Campus Office Address / Building</label>
                <select
                  value={profileBuilding}
                  onChange={e => setProfileBuilding(e.target.value)}
                  className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-indigo-500"
                >
                  <option value="Turing Hall (Block A)">Turing Hall (Block A)</option>
                  <option value="Euler Building (Block B)">Euler Building (Block B)</option>
                  <option value="Tesla Complex (Block C)">Tesla Complex (Block C)</option>
                  <option value="Curie Lab (Block D)">Curie Lab (Block D)</option>
                </select>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold flex items-center gap-2 cursor-pointer shadow-md shadow-indigo-600/30"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Profile Changes</span>
                </button>
              </div>
            </form>
          </div>

          {/* Change Password Card */}
          <div className="glass-card p-6 rounded-2xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Key className="w-5 h-5 text-cyan-400" />
              <span>Change Password & Credentials</span>
            </h3>
            <p className="text-xs text-slate-400">
              Update your account password for portal access.
            </p>

            <form onSubmit={handleChangePassword} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 mb-1 font-semibold">Current Password</label>
                <input 
                  type="password" 
                  required
                  value={currentPassword}
                  onChange={e => setCurrentPassword(e.target.value)}
                  placeholder="Enter current password"
                  className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 mb-1 font-semibold">New Password</label>
                <input 
                  type="password" 
                  required
                  value={newPassword}
                  onChange={e => setNewPassword(e.target.value)}
                  placeholder="Enter new password"
                  className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 mb-1 font-semibold">Confirm New Password</label>
                <input 
                  type="password" 
                  required
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white focus:border-cyan-500"
                />
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-bold flex items-center gap-2 cursor-pointer shadow-md shadow-cyan-600/30"
                >
                  <Lock className="w-4 h-4" />
                  <span>Update Password</span>
                </button>
              </div>
            </form>
          </div>

        </div>
      )}

      {/* Duty Swap Request Modal */}
      {selectedDutyForSwap && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <ArrowRightLeft className="w-5 h-5 text-indigo-400" />
                <span>Request Duty Swap</span>
              </h3>
              <button onClick={() => setSelectedDutyForSwap(null)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-400">
              Submitting swap request for <strong>{selectedDutyForSwap.courseCode} ({selectedDutyForSwap.date} {selectedDutyForSwap.timeSlot})</strong>.
            </p>

            <form onSubmit={handleSendSwapRequest} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Reason for Swap Request</label>
                <textarea 
                  rows="3" 
                  required
                  placeholder="e.g. Unavoidable lecture clash or emergency travel..."
                  value={swapReason}
                  onChange={e => setSwapReason(e.target.value)}
                  className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                ></textarea>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button 
                  type="button" 
                  onClick={() => setSelectedDutyForSwap(null)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-semibold"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Request</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

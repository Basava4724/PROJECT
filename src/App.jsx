import React, { useState } from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import ExamSchedule from './components/ExamSchedule';
import FacultyDirectory from './components/FacultyDirectory';
import ConflictHub from './components/ConflictHub';
import FacultyPortal from './components/FacultyPortal';
import AllocationModal from './components/AllocationModal';
import TransparencyModal from './components/TransparencyModal';
import AIAssistant from './components/AIAssistant';

import RoleSelectionPage from './components/RoleSelectionPage';
import CoordinatorLoginPage from './components/CoordinatorLoginPage';
import FacultyLoginPage from './components/FacultyLoginPage';

import { INITIAL_EXAMS, INITIAL_FACULTY } from './data/initialData';
import { runAutoAllocation } from './utils/aiSolver';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginView, setLoginView] = useState('role-selection');
  const [currentUser, setCurrentUser] = useState(null);
  const [userRole, setUserRole] = useState('admin');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [exams, setExams] = useState(INITIAL_EXAMS);
  const [facultyList, setFacultyList] = useState(INITIAL_FACULTY);
  
  // Real-time mobile push notifications state
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "📱 Emergency Shift Replacement",
      message: "Dr. Robert Vance was assigned to CS401 Deep Learning in Auditorium A.",
      time: "5 mins ago",
      read: false
    },
    {
      id: 2,
      title: "⚡ AI Schedule Optimized",
      message: "Coordinator ran full MIP allocation engine with 0 timetable collisions.",
      time: "25 mins ago",
      read: false
    }
  ]);

  // Modals & Sidepanel state
  const [isAllocationModalOpen, setIsAllocationModalOpen] = useState(false);
  const [selectedExamForTransparency, setSelectedExamForTransparency] = useState(null);
  const [isAIPanelOpen, setIsAIPanelOpen] = useState(false);
  const [efficiencyScore, setEfficiencyScore] = useState(94);

  // Compute live stats
  const totalExams = exams.length;
  const assignedInvigilators = facultyList.reduce((acc, f) => acc + f.currentDuties, 0);
  const conflictCount = exams.filter(e => e.hasConflict || e.status !== 'Fully Assigned').length;

  const stats = {
    totalExams,
    assignedInvigilators,
    conflictCount,
    efficiencyScore
  };

  const handleLogin = (user) => {
    setCurrentUser(user);
    setUserRole(user.role);
    setIsLoggedIn(true);
    if (user.role === 'faculty') {
      setActiveTab('my-duties');
    } else {
      setActiveTab('dashboard');
    }
  };

  const handleSetUserRole = (newRole) => {
    setUserRole(newRole);
    if (newRole === 'admin') {
      setCurrentUser({
        role: 'admin',
        name: 'Dr. Arthur Pendelton',
        title: 'Chief Exam Coordinator',
        email: 'coordinator@univ.edu',
        avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80'
      });
      setActiveTab('dashboard');
    } else {
      const fac = facultyList[0];
      setCurrentUser({
        role: 'faculty',
        id: fac.id,
        name: fac.name,
        title: fac.role,
        email: fac.email,
        department: fac.department,
        building: fac.building,
        avatar: fac.avatar
      });
      setActiveTab('my-duties');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setLoginView('role-selection');
  };

  const addNotification = (title, message) => {
    const newNotif = {
      id: Date.now(),
      title,
      message,
      time: 'Just now',
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const handleMarkNotificationRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  // Delete faculty member (Coordinator feature)
  const handleDeleteFaculty = (facultyId) => {
    const deletedFac = facultyList.find(f => f.id === facultyId);
    setFacultyList(prev => prev.filter(f => f.id !== facultyId));

    // Remove deleted faculty from exam assignments
    setExams(prev => prev.map(e => {
      const remainingAssigned = e.assignedFaculty.filter(af => af.facultyId !== facultyId);
      const isStillFullyStaffed = remainingAssigned.length >= e.requiredInvigilators;
      return {
        ...e,
        assignedFaculty: remainingAssigned,
        status: isStillFullyStaffed ? 'Fully Assigned' : 'Conflict',
        hasConflict: !isStillFullyStaffed,
        conflictDetails: isStillFullyStaffed ? null : `Faculty member ${deletedFac?.name || ''} removed. Unassigned shift slot!`
      };
    }));

    addNotification(
      "⚠️ Faculty Record Removed",
      `Coordinator deleted ${deletedFac?.name || 'Faculty member'} from directory.`
    );
  };

  // Update faculty profile (Faculty account feature)
  const handleUpdateFacultyProfile = (facultyId, updatedFields) => {
    setFacultyList(prev => prev.map(f => {
      if (f.id === facultyId) {
        return { ...f, ...updatedFields };
      }
      return f;
    }));

    if (currentUser?.id === facultyId) {
      setCurrentUser(prev => ({ ...prev, ...updatedFields }));
    }
  };

  // Run AI allocation solver
  const handleExecuteAllocation = () => {
    const result = runAutoAllocation(exams, facultyList);
    setExams(result.updatedExams);
    setFacultyList(result.updatedFaculty);
    setEfficiencyScore(result.efficiencyScore);

    addNotification(
      "⚡ Mobile Alert: AI Schedule Auto-Allocated",
      `Exam Coordinator executed fresh optimization with ${result.efficiencyScore}% efficiency score.`
    );

    return result;
  };

  // Toggle shift availability for faculty
  const handleToggleAvailability = (facultyId, slot) => {
    const targetFaculty = facultyList.find(f => f.id === facultyId);
    if (!targetFaculty) return;

    const willBeAvailable = !targetFaculty.availability[slot];

    // 1. Update faculty availability state
    setFacultyList(prev => prev.map(f => {
      if (f.id === facultyId) {
        const updatedAvail = { ...f.availability, [slot]: willBeAvailable };
        return { ...f, availability: updatedAvail };
      }
      return f;
    }));

    // 2. If faculty becomes UNAVAILABLE for this shift slot, auto-remove them from scheduled exams in this slot
    if (!willBeAvailable) {
      let removedFromExamsCount = 0;
      const affectedCourses = [];

      setExams(prevExams => prevExams.map(e => {
        if (e.timeSlot === slot && e.assignedFaculty.some(af => af.facultyId === facultyId)) {
          removedFromExamsCount++;
          affectedCourses.push(e.courseCode);

          const remainingAssigned = e.assignedFaculty.filter(af => af.facultyId !== facultyId);
          const isStillFullyStaffed = remainingAssigned.length >= e.requiredInvigilators;

          let updatedStatus = 'Conflict';
          if (remainingAssigned.length === 0) {
            updatedStatus = 'Unassigned';
          } else if (!isStillFullyStaffed) {
            updatedStatus = 'Partially Assigned';
          } else {
            updatedStatus = 'Fully Assigned';
          }

          return {
            ...e,
            assignedFaculty: remainingAssigned,
            status: updatedStatus,
            hasConflict: !isStillFullyStaffed,
            conflictDetails: isStillFullyStaffed 
              ? null 
              : `Faculty member ${targetFaculty.name} is unavailable for ${slot} shift! Invigilator slot unassigned.`
          };
        }
        return e;
      }));

      // 3. Update duty count for faculty
      if (removedFromExamsCount > 0) {
        setFacultyList(prev => prev.map(f => {
          if (f.id === facultyId) {
            return {
              ...f,
              currentDuties: Math.max(0, f.currentDuties - removedFromExamsCount)
            };
          }
          return f;
        }));

        addNotification(
          "⚠️ Faculty Shift Conflict Alert",
          `${targetFaculty.name} was marked unavailable for ${slot} shift and automatically removed from ${affectedCourses.join(', ')}.`
        );
      }
    }
  };

  // Swap faculty for an exam
  const handleSwapFaculty = (examId, oldFacultyId, newFacultyId) => {
    const newFacultyObj = facultyList.find(f => f.id === newFacultyId);
    if (!newFacultyObj) return;

    let targetCourseCode = "Exam";

    setExams(prev => prev.map(e => {
      if (e.id === examId) {
        targetCourseCode = e.courseCode;
        const filtered = e.assignedFaculty.filter(af => af.facultyId !== oldFacultyId);
        filtered.push({
          facultyId: newFacultyObj.id,
          name: newFacultyObj.name,
          confidence: 97,
          reasoning: `Emergency replacement assigned by coordinator. Office in ${newFacultyObj.building}.`
        });

        const isFullyStaffed = filtered.length >= e.requiredInvigilators;

        return {
          ...e,
          assignedFaculty: filtered,
          status: isFullyStaffed ? 'Fully Assigned' : 'Partially Assigned',
          hasConflict: !isFullyStaffed,
          conflictDetails: isFullyStaffed ? null : e.conflictDetails
        };
      }
      return e;
    }));

    // Update duty counts
    setFacultyList(prev => prev.map(f => {
      if (f.id === oldFacultyId) return { ...f, currentDuties: Math.max(0, f.currentDuties - 1) };
      if (f.id === newFacultyId) return { ...f, currentDuties: f.currentDuties + 1 };
      return f;
    }));

    addNotification(
      `📱 Emergency Swap Alert: ${newFacultyObj.name}`,
      `Coordinator Dr. Pendelton assigned ${newFacultyObj.name} to invigilate ${targetCourseCode}.`
    );
  };

  // Request swap from faculty portal
  const handleRequestSwapFromFaculty = (examId, facultyId, reason) => {
    let courseName = "Exam";
    setExams(prev => prev.map(e => {
      if (e.id === examId) {
        courseName = e.courseCode;
        return {
          ...e,
          hasConflict: true,
          status: 'Conflict',
          conflictDetails: `Faculty swap requested by ${facultyId}: "${reason}"`
        };
      }
      return e;
    }));

    addNotification(
      "📩 Faculty Duty Swap Requested",
      `Faculty member requested shift swap for ${courseName}. Reason: "${reason}"`
    );
  };

  // Add new exam session
  const handleAddExam = (newExam) => {
    setExams(prev => [newExam, ...prev]);
  };

  // Add new faculty member
  const handleAddFaculty = (newFaculty) => {
    setFacultyList(prev => [...prev, newFaculty]);
  };

  // Authentication Router Views
  if (!isLoggedIn) {
    if (loginView === 'coordinator-login') {
      return (
        <CoordinatorLoginPage
          onLogin={handleLogin}
          onBackToRoleSelection={() => setLoginView('role-selection')}
          onSwitchToFaculty={() => setLoginView('faculty-login')}
        />
      );
    }

    if (loginView === 'faculty-login') {
      return (
        <FacultyLoginPage
          facultyList={facultyList}
          onLogin={handleLogin}
          onBackToRoleSelection={() => setLoginView('role-selection')}
          onSwitchToCoordinator={() => setLoginView('coordinator-login')}
        />
      );
    }

    return (
      <RoleSelectionPage
        onSelectCoordinator={() => setLoginView('coordinator-login')}
        onSelectFaculty={() => setLoginView('faculty-login')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Global Header */}
      <Header
        currentUser={currentUser}
        userRole={userRole}
        setUserRole={handleSetUserRole}
        stats={stats}
        onRunAllocation={() => setIsAllocationModalOpen(true)}
        onToggleAIPanel={() => setIsAIPanelOpen(!isAIPanelOpen)}
        isAIPanelOpen={isAIPanelOpen}
        onOpenConflicts={() => setActiveTab('conflicts')}
        onLogout={handleLogout}
        notifications={notifications}
        onMarkNotificationRead={handleMarkNotificationRead}
      />

      {/* Main Body Layout */}
      <div className="flex-1 flex flex-col md:flex-row min-h-0">
        
        {/* Navigation Sidebar */}
        <Navigation
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          userRole={userRole}
          conflictCount={conflictCount}
        />

        {/* Content View Area */}
        <main className="flex-1 p-4 lg:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
          
          {userRole === 'faculty' ? (
            <FacultyPortal
              currentUser={currentUser}
              facultyList={facultyList}
              exams={exams}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              onToggleAvailability={handleToggleAvailability}
              onRequestSwap={handleRequestSwapFromFaculty}
              notifications={notifications}
              onUpdateFacultyProfile={handleUpdateFacultyProfile}
            />
          ) : (
            <>
              {activeTab === 'dashboard' && (
                <Dashboard
                  exams={exams}
                  facultyList={facultyList}
                  stats={stats}
                  onRunAllocation={() => setIsAllocationModalOpen(true)}
                  onOpenConflicts={() => setActiveTab('conflicts')}
                  onSelectExam={(exam) => setSelectedExamForTransparency(exam)}
                  onNavigateTab={(tab) => setActiveTab(tab)}
                />
              )}

              {activeTab === 'exams' && (
                <ExamSchedule
                  exams={exams}
                  onSelectExam={(exam) => setSelectedExamForTransparency(exam)}
                  onOpenSwap={(exam) => setActiveTab('conflicts')}
                  onAddExam={handleAddExam}
                />
              )}

              {activeTab === 'faculty' && (
                <FacultyDirectory
                  facultyList={facultyList}
                  onToggleAvailability={handleToggleAvailability}
                  onAddFaculty={handleAddFaculty}
                  onDeleteFaculty={handleDeleteFaculty}
                />
              )}

              {activeTab === 'conflicts' && (
                <ConflictHub
                  exams={exams}
                  facultyList={facultyList}
                  onSwapFaculty={handleSwapFaculty}
                  onRunAllocation={() => setIsAllocationModalOpen(true)}
                />
              )}
            </>
          )}

        </main>
      </div>

      {/* Modals & AI Sidepanel */}
      <AllocationModal
        isOpen={isAllocationModalOpen}
        onClose={() => setIsAllocationModalOpen(false)}
        onConfirmSolve={handleExecuteAllocation}
      />

      <TransparencyModal
        exam={selectedExamForTransparency}
        onClose={() => setSelectedExamForTransparency(null)}
      />

      <AIAssistant
        isOpen={isAIPanelOpen}
        onClose={() => setIsAIPanelOpen(false)}
        exams={exams}
        facultyList={facultyList}
        onRunAllocation={() => setIsAllocationModalOpen(true)}
        onNavigateTab={(tab) => setActiveTab(tab)}
        onOpenConflicts={() => setActiveTab('conflicts')}
      />

    </div>
  );
}

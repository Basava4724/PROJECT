export const INITIAL_FACULTY = [
  {
    id: "FAC-101",
    name: "Dr. Robert Vance",
    role: "Associate Professor",
    department: "Computer Science",
    email: "r.vance@univ.edu",
    phone: "+1 (555) 234-8901",
    building: "Turing Hall (Block A)",
    maxDuties: 4,
    currentDuties: 2,
    availability: { Morning: true, Afternoon: true, Evening: false },
    teachingTimetable: ["2026-08-10_09:00"], // Busy on Aug 10 Morning
    expertise: ["Algorithms", "AI"],
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "FAC-102",
    name: "Prof. Elena Rostova",
    role: "Full Professor",
    department: "Computer Science",
    email: "e.rostova@univ.edu",
    phone: "+1 (555) 345-9012",
    building: "Turing Hall (Block A)",
    maxDuties: 3,
    currentDuties: 1,
    availability: { Morning: true, Afternoon: true, Evening: true },
    teachingTimetable: ["2026-08-11_14:00"],
    expertise: ["Distributed Systems", "Database"],
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "FAC-103",
    name: "Dr. Marcus Chen",
    role: "Assistant Professor",
    department: "Electrical Eng.",
    email: "m.chen@univ.edu",
    phone: "+1 (555) 456-0123",
    building: "Tesla Complex (Block C)",
    maxDuties: 4,
    currentDuties: 3,
    availability: { Morning: false, Afternoon: true, Evening: true },
    teachingTimetable: ["2026-08-10_09:00", "2026-08-12_09:00"],
    expertise: ["VLSI", "Signal Processing"],
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "FAC-104",
    name: "Dr. Sarah Jenkins",
    role: "Senior Lecturer",
    department: "Mathematics",
    email: "s.jenkins@univ.edu",
    phone: "+1 (555) 567-1234",
    building: "Euler Building (Block B)",
    maxDuties: 5,
    currentDuties: 1,
    availability: { Morning: true, Afternoon: true, Evening: true },
    teachingTimetable: [],
    expertise: ["Calculus", "Linear Algebra"],
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "FAC-105",
    name: "Prof. Alan Turing-Smith",
    role: "Professor",
    department: "Computer Science",
    email: "a.tsmith@univ.edu",
    phone: "+1 (555) 678-2345",
    building: "Turing Hall (Block A)",
    maxDuties: 3,
    currentDuties: 3,
    availability: { Morning: true, Afternoon: false, Evening: false },
    teachingTimetable: ["2026-08-10_14:00"],
    expertise: ["Theory of Computation"],
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "FAC-106",
    name: "Dr. Priya Patel",
    role: "Assistant Professor",
    department: "Physics",
    email: "p.patel@univ.edu",
    phone: "+1 (555) 789-3456",
    building: "Curie Lab (Block D)",
    maxDuties: 4,
    currentDuties: 0,
    availability: { Morning: true, Afternoon: true, Evening: true },
    teachingTimetable: ["2026-08-11_09:00"],
    expertise: ["Quantum Mechanics"],
    avatar: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "FAC-107",
    name: "Dr. James Wilson",
    role: "Lecturer",
    department: "Electrical Eng.",
    email: "j.wilson@univ.edu",
    phone: "+1 (555) 890-4567",
    building: "Tesla Complex (Block C)",
    maxDuties: 4,
    currentDuties: 2,
    availability: { Morning: true, Afternoon: true, Evening: false },
    teachingTimetable: ["2026-08-12_14:00"],
    expertise: ["Robotics", "Control Systems"],
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "FAC-108",
    name: "Prof. Maria Santos",
    role: "Associate Professor",
    department: "Mathematics",
    email: "m.santos@univ.edu",
    phone: "+1 (555) 901-5678",
    building: "Euler Building (Block B)",
    maxDuties: 3,
    currentDuties: 1,
    availability: { Morning: false, Afternoon: true, Evening: true },
    teachingTimetable: [],
    expertise: ["Statistics", "Probability"],
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80"
  }
];

export const INITIAL_EXAMS = [
  {
    id: "EXAM-301",
    courseCode: "CS401",
    title: "Deep Learning & Neural Networks",
    department: "Computer Science",
    date: "2026-08-10",
    timeSlot: "Morning", // 09:00 - 12:00
    startTime: "09:00",
    endTime: "12:00",
    room: "Auditorium A (Turing Hall)",
    building: "Turing Hall (Block A)",
    roomCapacity: 120,
    enrolledStudents: 110,
    requiredInvigilators: 2,
    assignedFaculty: [
      {
        facultyId: "FAC-101",
        name: "Dr. Robert Vance",
        confidence: 96,
        reasoning: "Zero teaching overlap, office in Turing Hall (2 min walk), balanced workload (2/4)."
      }
    ],
    status: "Partially Assigned", // "Fully Assigned", "Partially Assigned", "Unassigned", "Conflict"
    hasConflict: true,
    conflictDetails: "Requires 2 invigilators due to 110 students. Currently missing 1 invigilator!"
  },
  {
    id: "EXAM-302",
    courseCode: "EE204",
    title: "Microprocessors & Embedded Systems",
    department: "Electrical Eng.",
    date: "2026-08-10",
    timeSlot: "Morning", // 09:00 - 12:00
    startTime: "09:00",
    endTime: "12:00",
    room: "Hall 102 (Tesla Complex)",
    building: "Tesla Complex (Block C)",
    roomCapacity: 60,
    enrolledStudents: 55,
    requiredInvigilators: 1,
    assignedFaculty: [
      {
        facultyId: "FAC-103",
        name: "Dr. Marcus Chen",
        confidence: 91,
        reasoning: "Assigned by schedule match. Note: Has morning teaching session overlap risk."
      }
    ],
    status: "Conflict",
    hasConflict: true,
    conflictDetails: "Dr. Marcus Chen has a teaching lecture scheduled on 2026-08-10 at 09:00!"
  },
  {
    id: "EXAM-303",
    courseCode: "MATH101",
    title: "Multivariable Calculus",
    department: "Mathematics",
    date: "2026-08-10",
    timeSlot: "Afternoon", // 14:00 - 17:00
    startTime: "14:00",
    endTime: "17:00",
    room: "Grand Exam Hall B",
    building: "Euler Building (Block B)",
    roomCapacity: 180,
    enrolledStudents: 165,
    requiredInvigilators: 3,
    assignedFaculty: [
      {
        facultyId: "FAC-104",
        name: "Dr. Sarah Jenkins",
        confidence: 99,
        reasoning: "Perfect fit. No timetable conflict, office in Euler Building, workload 1/5."
      },
      {
        facultyId: "FAC-108",
        name: "Prof. Maria Santos",
        confidence: 97,
        reasoning: "Department match, available afternoon slot, office adjacent to hall."
      },
      {
        facultyId: "FAC-106",
        name: "Dr. Priya Patel",
        confidence: 94,
        reasoning: "Zero previous duties assigned. Optimal workload rebalancing candidate."
      }
    ],
    status: "Fully Assigned",
    hasConflict: false,
    conflictDetails: null
  },
  {
    id: "EXAM-304",
    courseCode: "PHYS202",
    title: "Quantum Physics & Thermodynamics",
    department: "Physics",
    date: "2026-08-11",
    timeSlot: "Morning",
    startTime: "09:00",
    endTime: "12:00",
    room: "Lab 305 (Curie Hall)",
    building: "Curie Lab (Block D)",
    roomCapacity: 45,
    enrolledStudents: 40,
    requiredInvigilators: 1,
    assignedFaculty: [],
    status: "Unassigned",
    hasConflict: true,
    conflictDetails: "No invigilator allocated yet for upcoming exam."
  },
  {
    id: "EXAM-305",
    courseCode: "CS302",
    title: "Database System Internals",
    department: "Computer Science",
    date: "2026-08-11",
    timeSlot: "Afternoon",
    startTime: "14:00",
    endTime: "17:00",
    room: "Auditorium A (Turing Hall)",
    building: "Turing Hall (Block A)",
    roomCapacity: 120,
    enrolledStudents: 95,
    requiredInvigilators: 2,
    assignedFaculty: [
      {
        facultyId: "FAC-102",
        name: "Prof. Elena Rostova",
        confidence: 98,
        reasoning: "No timetable conflict, high domain proximity."
      },
      {
        facultyId: "FAC-107",
        name: "Dr. James Wilson",
        confidence: 92,
        reasoning: "Inter-department balance allocation."
      }
    ],
    status: "Fully Assigned",
    hasConflict: false,
    conflictDetails: null
  },
  {
    id: "EXAM-306",
    courseCode: "EE310",
    title: "Signals & Linear Systems",
    department: "Electrical Eng.",
    date: "2026-08-12",
    timeSlot: "Morning",
    startTime: "09:00",
    endTime: "12:00",
    room: "Hall 102 (Tesla Complex)",
    building: "Tesla Complex (Block C)",
    roomCapacity: 60,
    enrolledStudents: 58,
    requiredInvigilators: 1,
    assignedFaculty: [
      {
        facultyId: "FAC-107",
        name: "Dr. James Wilson",
        confidence: 95,
        reasoning: "No timetable overlap, department alignment."
      }
    ],
    status: "Fully Assigned",
    hasConflict: false,
    conflictDetails: null
  }
];

export const ROOMS_LIST = [
  { name: "Auditorium A (Turing Hall)", building: "Turing Hall (Block A)", capacity: 120 },
  { name: "Grand Exam Hall B", building: "Euler Building (Block B)", capacity: 180 },
  { name: "Hall 102 (Tesla Complex)", building: "Tesla Complex (Block C)", capacity: 60 },
  { name: "Lab 305 (Curie Hall)", building: "Curie Lab (Block D)", capacity: 45 },
  { name: "Seminar Room 4", building: "Euler Building (Block B)", capacity: 40 }
];

/**
 * Constraint-Satisfaction & Optimization AI Solver Simulation (Simulated OR-Tools MIP solver)
 */

export function calculateConfidenceScore(faculty, exam, currentDutyCount) {
  let score = 100;
  const reasons = [];

  // Check building proximity
  const facultyBuilding = faculty.building.split(' ')[0];
  const examBuilding = exam.building.split(' ')[0];
  if (facultyBuilding === examBuilding) {
    reasons.push(`Office in ${faculty.building} (same building, ~2m walk)`);
  } else {
    score -= 8;
    reasons.push(`Office in ${faculty.building} (~8m walk to ${exam.building})`);
  }

  // Workload fairness calculation
  const loadPercentage = (currentDutyCount / faculty.maxDuties) * 100;
  if (loadPercentage < 50) {
    reasons.push(`Under-utilized duty load (${currentDutyCount}/${faculty.maxDuties} duties)`);
  } else if (loadPercentage >= 75) {
    score -= 10;
    reasons.push(`High current duty load (${currentDutyCount}/${faculty.maxDuties} duties)`);
  } else {
    reasons.push(`Balanced workload index (${currentDutyCount}/${faculty.maxDuties} duties)`);
  }

  // Department alignment bonus
  if (faculty.department === exam.department) {
    reasons.push(`Same department domain (${faculty.department})`);
  } else {
    reasons.push(`Cross-department inter-faculty assignment`);
  }

  // Check teaching timetable safety
  const slotKey = `${exam.date}_${exam.startTime}`;
  if (faculty.teachingTimetable.includes(slotKey)) {
    score -= 50;
    reasons.push(`⚠️ WARNING: Class lecture schedule conflict at ${exam.startTime}`);
  } else {
    reasons.push(`Zero teaching timetable collision`);
  }

  const finalScore = Math.max(40, Math.min(99, score));
  return {
    confidence: finalScore,
    reasoning: reasons.join(". ") + "."
  };
}

export function runAutoAllocation(exams, facultyList) {
  const updatedExams = JSON.parse(JSON.stringify(exams));
  const updatedFaculty = JSON.parse(JSON.stringify(facultyList));
  
  // Reset faculty current duty counts for clean global solver recalculation
  updatedFaculty.forEach(f => {
    f.currentDuties = 0;
  });

  let totalSlotsNeeded = 0;
  let totalAssignedSlots = 0;
  let solvedConflictsCount = 0;

  // Global schedule solver loop
  updatedExams.forEach(exam => {
    totalSlotsNeeded += exam.requiredInvigilators;
    const slotKey = `${exam.date}_${exam.startTime}`;
    
    // Clear old assignment if running fresh AI optimization
    const assigned = [];
    const usedFacultyIds = new Set();

    for (let slot = 0; slot < exam.requiredInvigilators; slot++) {
      // Find candidate faculty sorted by suitability penalty score
      const candidates = updatedFaculty.filter(f => {
        if (usedFacultyIds.has(f.id)) return false;
        // Hard constraint check: faculty available for slot
        if (!f.availability[exam.timeSlot]) return false;
        // Hard constraint check: no teaching timetable overlap
        if (f.teachingTimetable.includes(slotKey)) return false;
        // Check double booking in another exam at same time
        const doubleBooked = updatedExams.some(e => 
          e.id !== exam.id &&
          e.date === exam.date &&
          e.timeSlot === exam.timeSlot &&
          e.assignedFaculty.some(af => af.facultyId === f.id)
        );
        if (doubleBooked) return false;
        // Max duty load check
        if (f.currentDuties >= f.maxDuties) return false;

        return true;
      });

      // Sort candidates by workload fairness (least duties first) and proximity
      candidates.sort((a, b) => {
        const ratioA = a.currentDuties / a.maxDuties;
        const ratioB = b.currentDuties / b.maxDuties;
        if (ratioA !== ratioB) return ratioA - ratioB;

        const sameBuildingA = a.building.split(' ')[0] === exam.building.split(' ')[0] ? 0 : 1;
        const sameBuildingB = b.building.split(' ')[0] === exam.building.split(' ')[0] ? 0 : 1;
        return sameBuildingA - sameBuildingB;
      });

      if (candidates.length > 0) {
        const bestCandidate = candidates[0];
        bestCandidate.currentDuties += 1;
        usedFacultyIds.add(bestCandidate.id);

        const evalScore = calculateConfidenceScore(bestCandidate, exam, bestCandidate.currentDuties);
        assigned.push({
          facultyId: bestCandidate.id,
          name: bestCandidate.name,
          confidence: evalScore.confidence,
          reasoning: evalScore.reasoning
        });
        totalAssignedSlots++;
      }
    }

    exam.assignedFaculty = assigned;
    if (assigned.length === exam.requiredInvigilators) {
      exam.status = "Fully Assigned";
      exam.hasConflict = false;
      exam.conflictDetails = null;
      solvedConflictsCount++;
    } else if (assigned.length > 0) {
      exam.status = "Partially Assigned";
      exam.hasConflict = true;
      exam.conflictDetails = `Shortage of ${exam.requiredInvigilators - assigned.length} invigilator(s) due to timetable/availability constraints.`;
    } else {
      exam.status = "Unassigned";
      exam.hasConflict = true;
      exam.conflictDetails = "No available faculty found meeting all hard constraints.";
    }
  });

  const efficiencyScore = Math.round((totalAssignedSlots / totalSlotsNeeded) * 100);

  return {
    updatedExams,
    updatedFaculty,
    efficiencyScore: isNaN(efficiencyScore) ? 100 : efficiencyScore,
    totalAssignedSlots,
    totalSlotsNeeded
  };
}

export function findEmergencySubstitutes(exam, problemFacultyId, allExams, facultyList) {
  const slotKey = `${exam.date}_${exam.startTime}`;
  
  // Exclude already assigned faculty to this exam
  const currentAssignedIds = new Set((exam.assignedFaculty || []).map(f => f.facultyId));
  currentAssignedIds.add(problemFacultyId);

  const candidates = [];

  facultyList.forEach(faculty => {
    if (currentAssignedIds.has(faculty.id)) return;

    const reasons = [];
    let isEligible = true;
    let matchScore = 95;

    // Check availability slot
    if (!faculty.availability[exam.timeSlot]) {
      isEligible = false;
      reasons.push("Marked unavailable for " + exam.timeSlot);
    }

    // Check teaching schedule overlap
    if (faculty.teachingTimetable.includes(slotKey)) {
      isEligible = false;
      reasons.push("Teaching lecture conflict at " + exam.startTime);
    }

    // Check double booking in other exams at same time
    const doubleBooked = allExams.some(e => 
      e.date === exam.date &&
      e.timeSlot === exam.timeSlot &&
      e.assignedFaculty.some(af => af.facultyId === faculty.id)
    );
    if (doubleBooked) {
      isEligible = false;
      reasons.push("Double-booked in another exam at " + exam.timeSlot);
    }

    if (faculty.currentDuties >= faculty.maxDuties) {
      matchScore -= 20;
      reasons.push("Reached max weekly duty capacity (" + faculty.maxDuties + ")");
    } else {
      reasons.push(`Workload capacity available (${faculty.currentDuties}/${faculty.maxDuties} duties)`);
    }

    // Proximity check
    const facultyBuilding = faculty.building.split(' ')[0];
    const examBuilding = exam.building.split(' ')[0];
    if (facultyBuilding === examBuilding) {
      matchScore += 5;
      reasons.push(`Same building (${faculty.building}) - instant arrival`);
    } else {
      matchScore -= 5;
      reasons.push(`Office in ${faculty.building} (~5-10m transit)`);
    }

    if (isEligible) {
      const finalScore = Math.min(99, Math.max(50, matchScore - (faculty.currentDuties * 3)));
      candidates.push({
        faculty,
        matchScore: finalScore,
        reasons: reasons.join(". ") + "."
      });
    }
  });

  // Sort by highest match score
  candidates.sort((a, b) => b.matchScore - a.matchScore);
  return candidates.slice(0, 3);
}

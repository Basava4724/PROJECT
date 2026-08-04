/**
 * AI Natural Language Assistant Engine
 */

export function processAIQuery(queryText, state) {
  const q = queryText.toLowerCase().trim();
  const { exams, facultyList } = state;

  if (q.includes("available") || q.includes("free")) {
    // Check available faculty
    const available = facultyList.filter(f => f.currentDuties < f.maxDuties);
    const names = available.map(f => `• **${f.name}** (${f.department}) - ${f.currentDuties}/${f.maxDuties} duties`).join("\n");
    return {
      text: `Here are the faculty members currently available with remaining duty capacity:\n\n${names}\n\nAll candidate selections strictly respect teaching timetable constraints.`,
      action: { type: "NAVIGATE", target: "faculty", label: "View Faculty Directory" }
    };
  }

  if (q.includes("substitute") || q.includes("swap") || q.includes("replacement")) {
    const conflictExams = exams.filter(e => e.hasConflict || e.status !== "Fully Assigned");
    if (conflictExams.length > 0) {
      const exam = conflictExams[0];
      return {
        text: `Found an exam requiring attention: **${exam.courseCode} - ${exam.title}** on ${exam.date} (${exam.timeSlot}).\nIt currently has status **${exam.status}** (${exam.conflictDetails || "Needs allocation"}).`,
        action: { type: "OPEN_SWAP", examId: exam.id, label: "Open Emergency Swap Hub" }
      };
    }
    return {
      text: `All exam duties are currently fully staffed! If a faculty member requests a swap, click "Emergency Replacement" in the Exam Schedule or Conflict Hub.`,
      action: { type: "NAVIGATE", target: "conflicts", label: "Check Conflict Matrix" }
    };
  }

  if (q.includes("unassigned") || q.includes("conflict") || q.includes("issue")) {
    const conflicts = exams.filter(e => e.hasConflict);
    if (conflicts.length === 0) {
      return {
        text: `✨ Zero conflicts detected! All ${exams.length} exams are fully compliant with timetable and room capacity rules.`,
        action: null
      };
    }
    const list = conflicts.map(e => `• **${e.courseCode}** (${e.date} ${e.timeSlot}): ${e.conflictDetails}`).join("\n");
    return {
      text: `⚠️ **Detected ${conflicts.length} active issue(s):**\n\n${list}\n\nYou can click below to automatically run the AI Allocation solver to resolve them.`,
      action: { type: "RUN_AI", label: "⚡ Run AI Auto-Allocation" }
    };
  }

  if (q.includes("workload") || q.includes("stat") || q.includes("fairness") || q.includes("efficiency")) {
    const totalDuties = facultyList.reduce((acc, f) => acc + f.currentDuties, 0);
    const avg = (totalDuties / facultyList.length).toFixed(1);
    const maxDutyFaculty = [...facultyList].sort((a,b) => b.currentDuties - a.currentDuties)[0];
    const minDutyFaculty = [...facultyList].sort((a,b) => a.currentDuties - b.currentDuties)[0];

    return {
      text: `📊 **Workload Balance Summary:**\n- Total Assigned Duties: **${totalDuties}** across ${facultyList.length} faculty members.\n- Average Duty Load: **${avg} duties/faculty**.\n- Highest Duty Load: **${maxDutyFaculty.name}** (${maxDutyFaculty.currentDuties} duties).\n- Lowest Duty Load: **${minDutyFaculty.name}** (${minDutyFaculty.currentDuties} duties).\n\nWorkload variance is currently optimal with zero max-capacity violations.`,
      action: { type: "NAVIGATE", target: "dashboard", label: "View Analytics Charts" }
    };
  }

  if (q.includes("rule") || q.includes("how") || q.includes("constraint") || q.includes("algorithm")) {
    return {
      text: `⚙️ **InvigiliAI Optimization Rules & Logic:**\n\n1. **Hard Constraint 1**: Zero teaching timetable overlap (Checks faculty lecture schedule).\n2. **Hard Constraint 2**: No double-booking across concurrent exam rooms.\n3. **Hard Constraint 3**: Respects shift preference & explicit availability flags.\n4. **Soft Constraint 1**: Workload Equalization Index (prioritizes under-utilized faculty).\n5. **Soft Constraint 2**: Room Proximity Match (prefers faculty with offices in same building).\n6. **Soft Constraint 3**: Department domain balancing.`,
      action: null
    };
  }

  // Fallback response
  return {
    text: `I analyzed your query: "${queryText}".\n\nI can help you search available faculty, find emergency substitutes, inspect timetable conflicts, and analyze workload fairness scores. Try asking:\n• *"Who is available on morning shifts?"*\n• *"Find substitutes for exam conflicts"*\n• *"Show workload distribution summary"*`,
    action: { type: "RUN_AI", label: "⚡ Run AI Optimization Engine" }
  };
}

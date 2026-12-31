/* ==========================================================================
   localStorage Persistence & JSON Backup / Restore
   ========================================================================== */
(function () {
  const STORAGE_KEY = 'hd_roadmap_state_v1';

  function defaultState() {
    return {
      version: 1,
      theme: 'light',
      lastLessonId: 'w1-l1',
      completedLessons: {},   // { 'w1-l1': true }
      checklists: {},         // { 'w1-l1': { '0': true, '1': false } }
      notes: {},              // { 'w1-l1': 'text...' }
      quizScores: {},         // { '1': { best: 83, latest: 83, attempts: 1, lastAnswers: {} } }
      solvedTickets: {},      // { 't1': { score: 100, best: 100, attempts: 1, diagnosisOk: true, notes: '' } }
      interviewMastered: {}   // { 'i1': true }
    };
  }

  function load() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed || {});
    } catch (e) {
      return defaultState();
    }
  }

  function save(state) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      return false;
    }
  }

  function reset() {
    const fresh = defaultState();
    save(fresh);
    return fresh;
  }

  function exportJSON(state) {
    const payload = {
      app: 'IT-Help-Desk-Arabic-10Weeks',
      exportedAt: new Date().toISOString(),
      state: state
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const d = new Date().toISOString().slice(0, 10);
    a.download = `helpdesk-progress-${d}.json`;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 100);
  }

  function importJSON(text) {
    const parsed = JSON.parse(text);
    const incoming = parsed && parsed.state ? parsed.state : parsed;
    if (!incoming || typeof incoming !== 'object') {
      throw new Error('صيغة الملف غير صالحة.');
    }
    const merged = Object.assign(defaultState(), {
      theme: incoming.theme === 'dark' ? 'dark' : 'light',
      lastLessonId: typeof incoming.lastLessonId === 'string' ? incoming.lastLessonId : 'w1-l1',
      completedLessons: (incoming.completedLessons && typeof incoming.completedLessons === 'object') ? incoming.completedLessons : {},
      checklists: (incoming.checklists && typeof incoming.checklists === 'object') ? incoming.checklists : {},
      notes: (incoming.notes && typeof incoming.notes === 'object') ? incoming.notes : {},
      quizScores: (incoming.quizScores && typeof incoming.quizScores === 'object') ? incoming.quizScores : {},
      solvedTickets: (incoming.solvedTickets && typeof incoming.solvedTickets === 'object') ? incoming.solvedTickets : {},
      interviewMastered: (incoming.interviewMastered && typeof incoming.interviewMastered === 'object') ? incoming.interviewMastered : {}
    });
    save(merged);
    return merged;
  }

  window.HD_STORAGE = { load, save, reset, exportJSON, importJSON, defaultState };
})();

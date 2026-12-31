/* ==========================================================================
   IT Help Desk 10-Week Learning Platform — Core Application Controller
   ========================================================================== */
(function () {
  const DATA = window.HD_DATA || { weeks: [], commands: [], tickets: [], interviews: [], quizzes: {} };
  const STORE = window.HD_STORAGE;
  const UI = window.HD_UI;

  let state = STORE.load();

  // Ephemeral UI State
  let currentView = 'dashboard'; // dashboard | lesson | commands | tickets | interviews | quizzes
  let activeLessonId = state.lastLessonId || 'w1-l1';
  let openWeeks = { 1: true };
  let cmdSearch = '';
  let cmdCategory = 'الكل';
  let activeTicketId = (DATA.tickets[0] && DATA.tickets[0].id) || null;
  let ticketLevelFilter = 'الكل';
  let ticketSelection = {}; // { [ticketId]: { diagnosis: null, steps: {}, notes: '', graded: false } }
  let interviewMode = 'flashcards'; // flashcards | quiz
  let interviewCategory = 'الكل';
  let interviewIdx = 0;
  let interviewRevealed = false;
  let interviewQuizAnswers = {}; // { [id]: idx }
  let interviewQuizGraded = false;
  let activeQuizWeek = 1;
  let quizDraftAnswers = {}; // { [weekId]: { [qIdx]: optIdx } }
  let quizGradedWeek = {};   // { [weekId]: true }

  // Flatten lessons for navigation & stats
  const allLessons = [];
  DATA.weeks.forEach(w => {
    w.lessons.forEach(l => allLessons.push({ weekId: w.id, weekTitle: w.title, lesson: l }));
  });

  function findLesson(lessonId) {
    return allLessons.find(x => x.lesson.id === lessonId) || allLessons[0];
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme === 'dark' ? 'dark' : 'light');
    const moon = document.getElementById('theme-icon-moon');
    const sun = document.getElementById('theme-icon-sun');
    if (moon && sun) {
      if (state.theme === 'dark') {
        moon.style.display = 'none';
        sun.style.display = 'block';
      } else {
        moon.style.display = 'block';
        sun.style.display = 'none';
      }
    }
  }

  function computeStats() {
    const totalLessons = allLessons.length;
    let completedLessons = 0;
    let totalChecks = 0;
    let doneChecks = 0;

    allLessons.forEach(({ lesson }) => {
      if (state.completedLessons[lesson.id]) completedLessons++;
      const cList = lesson.checklist || [];
      totalChecks += cList.length;
      const saved = state.checklists[lesson.id] || {};
      cList.forEach((_, idx) => { if (saved[idx]) doneChecks++; });
    });

    const totalQuizzes = DATA.weeks.length;
    let passedQuizzes = 0;
    let quizScoreSum = 0;
    let attemptedQuizzes = 0;
    DATA.weeks.forEach(w => {
      const qs = state.quizScores[w.id];
      if (qs && typeof qs.best === 'number') {
        attemptedQuizzes++;
        quizScoreSum += qs.best;
        if (qs.best >= 60) passedQuizzes++;
      }
    });

    const totalTickets = DATA.tickets.length;
    const solvedTickets = Object.values(state.solvedTickets || {}).filter(t => t && t.score >= 70).length;

    const totalInterviews = DATA.interviews.length;
    const masteredInterviews = Object.values(state.interviewMastered || {}).filter(Boolean).length;

    // Weighted overall progress: 50% lessons, 20% checklists, 15% tickets, 15% quizzes
    const pLessons = totalLessons ? (completedLessons / totalLessons) : 0;
    const pChecks = totalChecks ? (doneChecks / totalChecks) : 0;
    const pTickets = totalTickets ? (solvedTickets / totalTickets) : 0;
    const pQuizzes = totalQuizzes ? (passedQuizzes / totalQuizzes) : 0;
    const overallPct = Math.round((pLessons * 50) + (pChecks * 20) + (pTickets * 15) + (pQuizzes * 15));

    return {
      totalLessons, completedLessons,
      totalChecks, doneChecks,
      totalQuizzes, passedQuizzes, attemptedQuizzes,
      avgQuiz: attemptedQuizzes ? Math.round(quizScoreSum / attemptedQuizzes) : 0,
      totalTickets, solvedTickets,
      totalInterviews, masteredInterviews,
      overallPct
    };
  }

  function renderSidebar() {
    const stats = computeStats();
    const pctEl = document.getElementById('sidebar-pct');
    const barEl = document.getElementById('sidebar-bar');
    if (pctEl) pctEl.textContent = stats.overallPct + '%';
    if (barEl) {
      barEl.style.width = stats.overallPct + '%';
      barEl.classList.toggle('done', stats.overallPct === 100);
    }

    const tree = document.getElementById('curriculum-tree');
    if (!tree) return;

    tree.innerHTML = DATA.weeks.map(week => {
      const doneInWeek = week.lessons.filter(l => state.completedLessons[l.id]).length;
      const isOpen = !!openWeeks[week.id];
      const qScore = state.quizScores[week.id];

      return (
        '<div class="week-group' + (isOpen ? ' open' : '') + '" data-week-group="' + week.id + '">' +
          '<button type="button" class="week-toggle" data-toggle-week="' + week.id + '">' +
            '<div class="week-toggle-info">' +
              '<span class="week-toggle-num">الأسبوع ' + week.id + '</span>' +
              '<span class="week-toggle-title">' + UI.escapeHtml(week.shortTitle) + '</span>' +
            '</div>' +
            '<div class="week-toggle-meta">' +
              '<span dir="ltr">' + doneInWeek + '/' + week.lessons.length + '</span>' +
              '<span class="chevron">◀</span>' +
            '</div>' +
          '</button>' +
          '<div class="lesson-list">' +
            week.lessons.map(l => {
              const isDone = !!state.completedLessons[l.id];
              const isActive = currentView === 'lesson' && activeLessonId === l.id;
              return (
                '<button type="button" class="lesson-link' + (isActive ? ' active' : '') + '" data-open-lesson="' + l.id + '">' +
                  '<span class="lesson-status-dot' + (isDone ? ' done' : '') + '">' + (isDone ? '✓' : '') + '</span>' +
                  '<span>' + UI.fmt(l.title) + '</span>' +
                '</button>'
              );
            }).join('') +
            '<button type="button" class="lesson-link quiz-link' + (currentView === 'quizzes' && activeQuizWeek === week.id ? ' active' : '') + '" data-open-quiz="' + week.id + '">' +
              '<span>اختبار الأسبوع ' + week.id + (qScore ? ' (' + qScore.best + '%)' : '') + '</span>' +
            '</button>' +
          '</div>' +
        '</div>'
      );
    }).join('');
  }

  function updateNavTabs() {
    document.querySelectorAll('.nav-tab').forEach(btn => {
      const v = btn.getAttribute('data-view');
      btn.classList.toggle('active', v === currentView);
    });
  }

  function closeMobileSidebar() {
    const sb = document.getElementById('sidebar');
    const bd = document.getElementById('sidebar-backdrop');
    if (sb) sb.classList.remove('open');
    if (bd) bd.classList.remove('open');
  }

  function navigate(view, opts) {
    currentView = view;
    if (opts && opts.lessonId) {
      activeLessonId = opts.lessonId;
      state.lastLessonId = activeLessonId;
      const found = findLesson(activeLessonId);
      if (found) openWeeks[found.weekId] = true;
      STORE.save(state);
    }
    if (opts && opts.quizWeek) {
      activeQuizWeek = opts.quizWeek;
      openWeeks[activeQuizWeek] = true;
    }
    if (opts && opts.ticketId) {
      activeTicketId = opts.ticketId;
    }
    closeMobileSidebar();
    updateNavTabs();
    renderSidebar();
    renderMain();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function renderMain() {
    const main = document.getElementById('main-content');
    if (!main) return;
    if (currentView === 'dashboard') main.innerHTML = renderDashboard();
    else if (currentView === 'lesson') main.innerHTML = renderLesson();
    else if (currentView === 'commands') main.innerHTML = renderCommands();
    else if (currentView === 'tickets') main.innerHTML = renderTickets();
    else if (currentView === 'interviews') main.innerHTML = renderInterviews();
    else if (currentView === 'quizzes') main.innerHTML = renderQuizzes();
  }

  /* ========================================================================
     VIEW 1: DASHBOARD
     ======================================================================== */
  function renderDashboard() {
    const s = computeStats();
    const last = findLesson(state.lastLessonId || 'w1-l1');

    const weekCards = DATA.weeks.map(w => {
      const done = w.lessons.filter(l => state.completedLessons[l.id]).length;
      const pct = Math.round((done / w.lessons.length) * 100);
      const q = state.quizScores[w.id];
      const firstLesson = w.lessons[0].id;
      return (
        '<div class="week-card">' +
          '<div class="week-card-head">' +
            '<div>' +
              '<div class="week-card-num">الأسبوع ' + w.id + '</div>' +
              '<h3 class="week-card-title">' + UI.escapeHtml(w.title) + '</h3>' +
            '</div>' +
            '<span class="badge' + (pct === 100 ? ' badge-success' : '') + '" dir="ltr">' + pct + '%</span>' +
          '</div>' +
          '<p class="week-card-desc">' + UI.fmt(w.description) + '</p>' +
          '<div class="progress-bar sm"><div class="progress-fill' + (pct === 100 ? ' done' : '') + '" style="width:' + pct + '%"></div></div>' +
          '<div class="week-card-foot">' +
            '<span style="font-size:0.78rem;color:var(--text-muted)">الدروس: ' + done + '/' + w.lessons.length + (q ? ' • الاختبار: ' + q.best + '%' : '') + '</span>' +
            '<div style="display:flex;gap:6px">' +
              '<button type="button" class="btn btn-secondary btn-sm" data-open-quiz="' + w.id + '">الاختبار</button>' +
              '<button type="button" class="btn btn-primary btn-sm" data-open-lesson="' + firstLesson + '">' + (done > 0 && done < w.lessons.length ? 'متابعة' : 'فتح') + '</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    return (
      '<h1 class="page-title">خارطة طريق <span class="ltr-inline">IT Help Desk</span> (10 أسابيع)</h1>' +
      '<p class="page-subtitle">منصتك العملية الشاملة للانتقال من الأساسيات إلى الجاهزية الكاملة للعمل في الدعم الفني: دروس مركزة، أوامر طرفية، محاكي تذاكر، مختبر مقابلات، واختبارات أسبوعية.</p>' +

      '<div class="stats-grid">' +
        '<div class="stat-card">' +
          '<div class="stat-label">نسبة الإنجاز الكلية</div>' +
          '<div class="stat-value">' + s.overallPct + '%</div>' +
          '<div class="stat-sub">50% دروس • 20% مهام • 15% تذاكر • 15% اختبارات</div>' +
        '</div>' +
        '<div class="stat-card">' +
          '<div class="stat-label">الدروس المكتملة</div>' +
          '<div class="stat-value">' + s.completedLessons + '/' + s.totalLessons + '</div>' +
          '<div class="stat-sub">المهام العملية: ' + s.doneChecks + '/' + s.totalChecks + '</div>' +
        '</div>' +
        '<div class="stat-card">' +
          '<div class="stat-label">التذاكر المحلولة</div>' +
          '<div class="stat-value">' + s.solvedTickets + '/' + s.totalTickets + '</div>' +
          '<div class="stat-sub">النجاح من 70% فأعلى</div>' +
        '</div>' +
        '<div class="stat-card">' +
          '<div class="stat-label">الاختبارات المجتازة</div>' +
          '<div class="stat-value">' + s.passedQuizzes + '/' + s.totalQuizzes + '</div>' +
          '<div class="stat-sub">المتوسط: ' + (s.attemptedQuizzes ? s.avgQuiz + '%' : '—') + ' • المقابلات: ' + s.masteredInterviews + '/' + s.totalInterviews + '</div>' +
        '</div>' +
      '</div>' +

      '<div class="resume-banner">' +
        '<div>' +
          '<div class="resume-label">متابعة من حيث توقفت</div>' +
          '<div class="resume-title">الأسبوع ' + last.weekId + ': ' + UI.fmt(last.lesson.title) + '</div>' +
        '</div>' +
        '<button type="button" class="btn btn-primary" data-open-lesson="' + last.lesson.id + '">الانتقال للدرس</button>' +
      '</div>' +

      '<h2 class="section-heading">المسار الأسبوعي (10 أسابيع)</h2>' +
      '<div class="weeks-grid">' + weekCards + '</div>' +

      '<div class="card backup-bar">' +
        '<div>' +
          '<strong style="font-size:0.95rem">النسخ الاحتياطي للتقدم (<span class="ltr-inline">JSON</span>)</strong>' +
          '<div style="font-size:0.82rem;color:var(--text-secondary)">يتم حفظ كل تقدمك وملاحظاتك تلقائياً في المتصفح (<code dir="ltr">localStorage</code>). صدّر نسخة احتياطية لنقلها لجهاز آخر.</div>' +
        '</div>' +
        '<div class="backup-actions">' +
          '<button type="button" class="btn btn-secondary btn-sm" id="btn-export-json">تصدير JSON</button>' +
          '<button type="button" class="btn btn-secondary btn-sm" id="btn-import-json">استيراد JSON</button>' +
          '<button type="button" class="btn btn-danger-outline btn-sm" id="btn-reset-progress">إعادة ضبط التقدم</button>' +
        '</div>' +
      '</div>'
    );
  }

  /* ========================================================================
     VIEW 2: LESSON VIEW
     ======================================================================== */
  function renderLesson() {
    const idx = allLessons.findIndex(x => x.lesson.id === activeLessonId);
    const entry = idx >= 0 ? allLessons[idx] : allLessons[0];
    const lesson = entry.lesson;
    const prev = idx > 0 ? allLessons[idx - 1] : null;
    const next = idx < allLessons.length - 1 ? allLessons[idx + 1] : null;
    const isDone = !!state.completedLessons[lesson.id];
    const savedChecks = state.checklists[lesson.id] || {};
    const savedNote = state.notes[lesson.id] || '';

    const sectionsHtml = (lesson.sections || []).map(sec => {
      let body = '';
      if (sec.heading) body += '<h3>' + UI.fmt(sec.heading) + '</h3>';
      if (sec.paragraphs) {
        body += sec.paragraphs.map(p => '<p>' + UI.fmt(p) + '</p>').join('');
      }
      if (sec.table) {
        body += '<div class="data-table-wrap"><table class="data-table"><thead><tr>' +
          sec.table.headers.map(h => '<th>' + UI.fmt(h) + '</th>').join('') +
          '</tr></thead><tbody>' +
          sec.table.rows.map(row => '<tr>' + row.map(c => '<td>' + UI.fmt(c) + '</td>').join('') + '</tr>').join('') +
          '</tbody></table></div>';
      }
      if (sec.bullets) {
        body += '<ul>' + sec.bullets.map(b => '<li>' + UI.fmt(b) + '</li>').join('') + '</ul>';
      }
      if (sec.code) {
        body += UI.terminalBlock(sec.code.content, sec.code.label);
      }
      return body;
    }).join('');

    const mistakesHtml = (lesson.mistakes && lesson.mistakes.length)
      ? '<div class="callout callout-danger"><div class="callout-title">الأخطاء الشائعة التي يجب تجنبها</div><ul>' +
        lesson.mistakes.map(m => '<li>' + UI.fmt(m) + '</li>').join('') +
        '</ul></div>'
      : '';

    const scriptHtml = lesson.userScript
      ? '<div class="callout callout-info"><div class="callout-title">ماذا أقول للمستخدم؟</div>' +
        '<div class="script-box">' + UI.fmt(lesson.userScript) + '</div></div>'
      : '';

    const checklistHtml = (lesson.checklist && lesson.checklist.length)
      ? '<h2 class="section-heading">قائمة المهام العملية</h2><ul class="checklist">' +
        lesson.checklist.map((item, i) => {
          const checked = !!savedChecks[i];
          return (
            '<li class="checklist-item' + (checked ? ' checked' : '') + '">' +
              '<input type="checkbox" data-check-lesson="' + lesson.id + '" data-check-idx="' + i + '"' + (checked ? ' checked' : '') + ' />' +
              '<span>' + UI.fmt(item) + '</span>' +
            '</li>'
          );
        }).join('') +
        '</ul>'
      : '';

    return (
      '<div class="breadcrumb">' +
        '<button type="button" data-go-view="dashboard">لوحة التحكم</button>' +
        '<span>/</span>' +
        '<span>الأسبوع ' + entry.weekId + ': ' + UI.escapeHtml(entry.weekTitle) + '</span>' +
      '</div>' +

      '<div class="lesson-header">' +
        '<div>' +
          '<h1 class="page-title">' + UI.fmt(lesson.title) + '</h1>' +
          '<p style="margin:4px 0 0;color:var(--text-secondary)">' + UI.fmt(lesson.summary) + '</p>' +
          '<div class="lesson-meta-row">' +
            '<span class="badge badge-accent">الأسبوع ' + entry.weekId + '</span>' +
            '<span class="badge">' + UI.escapeHtml(lesson.duration) + '</span>' +
            (isDone ? '<span class="badge badge-success">مكتمل ✓</span>' : '') +
          '</div>' +
        '</div>' +
        '<button type="button" class="btn ' + (isDone ? 'btn-success' : 'btn-primary') + '" id="btn-toggle-complete" data-lesson-id="' + lesson.id + '">' +
          (isDone ? '✓ تم إكمال الدرس' : 'تحديد الدرس كمكتمل') +
        '</button>' +
      '</div>' +

      '<article class="lesson-body">' + sectionsHtml + '</article>' +
      mistakesHtml +
      scriptHtml +
      checklistHtml +

      '<h2 class="section-heading">ملاحظاتي الخاصة</h2>' +
      '<textarea id="lesson-notes" class="notes-textarea" data-notes-lesson="' + lesson.id + '" placeholder="اكتب ملخصك الشخصي، أو الأوامر التي تريد تذكرها، أو ما طبّقته في المختبر المنزلي...">' + UI.escapeHtml(savedNote) + '</textarea>' +
      '<div class="notes-status"><span>تُحفظ الملاحظات تلقائياً أثناء الكتابة</span><span id="notes-save-indicator">محفوظ</span></div>' +

      '<div class="lesson-nav-footer">' +
        (prev
          ? '<button type="button" class="btn btn-secondary" data-open-lesson="' + prev.lesson.id + '">→ الدرس السابق: ' + UI.escapeHtml(prev.lesson.title.slice(0, 34)) + (prev.lesson.title.length > 34 ? '…' : '') + '</button>'
          : '<span></span>') +
        '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
          '<button type="button" class="btn btn-secondary" data-open-quiz="' + entry.weekId + '">اختبار الأسبوع ' + entry.weekId + '</button>' +
          (next
            ? '<button type="button" class="btn btn-primary" data-open-lesson="' + next.lesson.id + '">الدرس التالي ←</button>'
            : '<button type="button" class="btn btn-primary" data-go-view="dashboard">العودة للوحة التحكم</button>') +
        '</div>' +
      '</div>'
    );
  }

  /* ========================================================================
     VIEW 3: COMMAND CHEAT SHEET
     ======================================================================== */
  function renderCommands() {
    const categories = ['الكل', 'Windows', 'Network', 'PowerShell'];
    const q = cmdSearch.trim().toLowerCase();
    const filtered = DATA.commands.filter(c => {
      const catOk = cmdCategory === 'الكل' || c.category === cmdCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        c.command.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q) ||
        (c.flags || []).some(f => f.flag.toLowerCase().includes(q) || f.desc.toLowerCase().includes(q))
      );
    });

    return (
      '<h1 class="page-title">قاموس الأوامر التفاعلي</h1>' +
      '<p class="page-subtitle">مرجع سريع وقابل للبحث لأهم أوامر <code dir="ltr">Windows</code> و<code dir="ltr">Network</code> و<code dir="ltr">PowerShell</code> مع شرح المعاملات ومثال مخرجات الطرفية وزر نسخ فوري.</p>' +

      '<div class="toolbar">' +
        '<input type="search" id="cmd-search" class="search-input" placeholder="ابحث بالأمر أو الوظيفة (مثل: spooler, dns, aduser, 3389)..." value="' + UI.escapeHtml(cmdSearch) + '" />' +
        '<div class="filter-pills">' +
          categories.map(cat => '<button type="button" class="pill' + (cmdCategory === cat ? ' active' : '') + '" data-cmd-cat="' + cat + '">' + (cat === 'الكل' ? cat : '<span class="ltr-inline">' + cat + '</span>') + '</button>').join('') +
        '</div>' +
      '</div>' +

      '<div style="font-size:0.82rem;color:var(--text-muted);margin-bottom:12px">النتائج المعروضة: ' + filtered.length + ' من ' + DATA.commands.length + '</div>' +

      (filtered.length
        ? '<div class="cmd-list">' + filtered.map(c => (
            '<div class="cmd-card">' +
              '<div class="cmd-head">' +
                '<div>' +
                  '<div class="cmd-syntax">' + UI.escapeHtml(c.command) + '</div>' +
                  '<div style="font-weight:700;font-size:0.93rem;margin-top:3px">' + UI.escapeHtml(c.title) + '</div>' +
                '</div>' +
                '<div style="display:flex;gap:6px;align-items:center">' +
                  '<span class="badge badge-accent" dir="ltr">' + UI.escapeHtml(c.category) + '</span>' +
                  '<button type="button" class="btn btn-secondary btn-sm" data-copy-cmd="' + UI.escapeHtml(c.command) + '">نسخ الأمر</button>' +
                '</div>' +
              '</div>' +
              '<p class="cmd-summary">' + UI.fmt(c.summary) + '</p>' +
              (c.flags && c.flags.length
                ? '<div class="cmd-flags">' + c.flags.map(f =>
                    '<div class="cmd-flag-item"><code dir="ltr">' + UI.escapeHtml(f.flag) + '</code> — ' + UI.escapeHtml(f.desc) + '</div>'
                  ).join('') + '</div>'
                : '') +
              UI.terminalBlock(c.output, 'مثال مخرجات الطرفية — ' + c.category) +
            '</div>'
          )).join('') + '</div>'
        : '<div class="empty-state">لا توجد أوامر مطابقة لبحثك. جرّب كلمة أخرى أو اختر «الكل».</div>')
    );
  }

  /* ========================================================================
     VIEW 4: TICKET SIMULATOR
     ======================================================================== */
  function getTicketDraft(t) {
    if (!ticketSelection[t.id]) {
      const prev = state.solvedTickets[t.id];
      ticketSelection[t.id] = {
        diagnosis: null,
        steps: {},
        notes: prev ? (prev.notes || '') : '',
        graded: false
      };
    }
    return ticketSelection[t.id];
  }

  function renderTickets() {
    const levels = ['الكل', 'مبتدئ', 'متوسط', 'متقدم'];
    const filtered = DATA.tickets.filter(t => ticketLevelFilter === 'الكل' || t.level === ticketLevelFilter);
    const active = filtered.find(t => t.id === activeTicketId) || filtered[0] || DATA.tickets[0];
    if (active) activeTicketId = active.id;

    const draft = active ? getTicketDraft(active) : null;
    const saved = active ? state.solvedTickets[active.id] : null;
    const totalSolved = Object.values(state.solvedTickets).filter(x => x && x.score >= 70).length;

    let feedbackHtml = '';
    if (active && draft && draft.graded) {
      const diagOk = draft.diagnosis === active.correctDiagnosis;
      const totalRightSteps = active.steps.filter(s => s.correct).length;
      let stepHits = 0;
      let stepPenalties = 0;
      active.steps.forEach((st, i) => {
        const picked = !!draft.steps[i];
        if (st.correct && picked) stepHits++;
        if (!st.correct && picked) stepPenalties++;
      });
      const diagScore = diagOk ? 40 : 0;
      const rawStepScore = Math.max(0, (stepHits - stepPenalties * 0.5) / Math.max(1, totalRightSteps));
      const finalScore = Math.round(diagScore + rawStepScore * 60);
      const passed = finalScore >= 70;

      feedbackHtml =
        '<div class="feedback-box" style="border-right:3px solid var(--' + (passed ? 'success' : 'warning') + ')">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px">' +
            '<strong style="font-size:1.02rem">نتيجة التقييم: <span dir="ltr">' + finalScore + '%</span></strong>' +
            '<span class="badge ' + (passed ? 'badge-success' : 'badge-warning') + '">' + (passed ? 'مقبول — تذكرة محلولة ✓' : 'تحتاج مراجعة وتعديل') + '</span>' +
          '</div>' +
          '<p style="margin:0 0 8px;font-size:0.89rem">' +
            (diagOk ? '✓ التشخيص الجذري صحيح.' : '✗ التشخيص الجذري غير صحيح. الصحيح هو: <strong>' + UI.fmt(active.diagnosisOptions[active.correctDiagnosis]) + '</strong>') +
          '</p>' +
          '<div style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:10px">الخطوات الصحيحة المختارة: ' + stepHits + '/' + totalRightSteps + (stepPenalties ? ' • أخطاء مختارة: ' + stepPenalties : '') + '</div>' +
          '<div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:10px 12px;font-size:0.85rem">' +
            '<strong>نموذج ملاحظة التذكرة الاحترافية (<span class="ltr-inline">Resolution Note</span>):</strong>' +
            '<div style="margin-top:4px;color:var(--text-secondary)">' + UI.fmt(active.modelNote) + '</div>' +
          '</div>' +
        '</div>';
    }

    return (
      '<h1 class="page-title">محاكي تذاكر الدعم الفني</h1>' +
      '<p class="page-subtitle">تدرّب على ' + DATA.tickets.length + ' تذكرة واقعية متدرجة الصعوبة: حدّد التشخيص الجذري، واختر خطوات الحل الصحيحة، ووثّق ملاحظتك للحصول على تقييم فوري. (المحلولة: ' + totalSolved + '/' + DATA.tickets.length + ')</p>' +

      '<div class="toolbar">' +
        '<div class="filter-pills">' +
          levels.map(lv => '<button type="button" class="pill' + (ticketLevelFilter === lv ? ' active' : '') + '" data-ticket-level="' + lv + '">' + lv + '</button>').join('') +
        '</div>' +
      '</div>' +

      '<div class="ticket-layout">' +
        '<div class="ticket-list">' +
          filtered.map(t => {
            const sv = state.solvedTickets[t.id];
            const isSolved = sv && sv.score >= 70;
            return (
              '<button type="button" class="ticket-item' + (active && active.id === t.id ? ' active' : '') + '" data-select-ticket="' + t.id + '">' +
                '<div class="ticket-item-top">' +
                  '<code dir="ltr">' + t.id + '</code>' +
                  '<span class="badge ' + (isSolved ? 'badge-success' : (t.level === 'متقدم' ? 'badge-danger' : t.level === 'متوسط' ? 'badge-warning' : '')) + '">' +
                    (isSolved ? '✓ ' + sv.best + '%' : t.level) +
                  '</span>' +
                '</div>' +
                '<div class="ticket-item-title">' + UI.escapeHtml(t.title) + '</div>' +
                '<div style="font-size:0.74rem;color:var(--text-muted)">' + UI.escapeHtml(t.category) + ' • ' + UI.escapeHtml(t.priority) + '</div>' +
              '</button>'
            );
          }).join('') +
        '</div>' +

        (active ? (
          '<div class="card">' +
            '<div class="ticket-detail-head">' +
              '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap">' +
                '<div>' +
                  '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px">' +
                    '<code dir="ltr">' + active.id + '</code>' +
                    '<span class="badge badge-accent">' + UI.escapeHtml(active.category) + '</span>' +
                    '<span class="badge badge-warning">' + UI.escapeHtml(active.priority) + '</span>' +
                    '<span class="badge">SLA: ' + UI.escapeHtml(active.sla) + '</span>' +
                  '</div>' +
                  '<h2 style="margin:0;font-size:1.18rem">' + UI.escapeHtml(active.title) + '</h2>' +
                  '<div style="font-size:0.82rem;color:var(--text-muted);margin-top:3px">المُبلِّغ: ' + UI.escapeHtml(active.user) + (saved ? ' • أفضل نتيجة محفوظة: ' + saved.best + '%' : '') + '</div>' +
                '</div>' +
              '</div>' +
              '<div class="ticket-msg">' + UI.fmt(active.message) + '</div>' +
            '</div>' +

            '<h3 style="margin:0 0 8px;font-size:0.96rem">1. ما هو التشخيص الجذري الأرجح؟</h3>' +
            '<div class="option-group">' +
              active.diagnosisOptions.map((opt, i) => {
                const picked = draft.diagnosis === i;
                let cls = '';
                if (draft.graded) {
                  if (i === active.correctDiagnosis) cls = ' correct';
                  else if (picked) cls = ' wrong';
                }
                return (
                  '<label class="option-row' + cls + '">' +
                    '<input type="radio" name="ticket-diag" data-ticket-diag="' + i + '"' + (picked ? ' checked' : '') + (draft.graded ? ' disabled' : '') + ' />' +
                    '<span>' + UI.fmt(opt) + '</span>' +
                  '</label>'
                );
              }).join('') +
            '</div>' +

            '<h3 style="margin:0 0 8px;font-size:0.96rem">2. اختر جميع خطوات الحل والتشخيص الصحيحة (تجنّب الخطوات الخاطئة)</h3>' +
            '<div class="option-group">' +
              active.steps.map((st, i) => {
                const picked = !!draft.steps[i];
                let cls = '';
                if (draft.graded) {
                  if (st.correct && picked) cls = ' correct';
                  else if (!st.correct && picked) cls = ' wrong';
                  else if (st.correct && !picked) cls = ' missed';
                }
                return (
                  '<label class="option-row' + cls + '">' +
                    '<input type="checkbox" data-ticket-step="' + i + '"' + (picked ? ' checked' : '') + (draft.graded ? ' disabled' : '') + ' />' +
                    '<div><div>' + UI.fmt(st.text) + '</div>' +
                      (draft.graded ? '<div style="font-size:0.8rem;color:var(--text-secondary);margin-top:3px">' + (st.correct ? '✓ ' : '✗ ') + UI.escapeHtml(st.why) + '</div>' : '') +
                    '</div>' +
                  '</label>'
                );
              }).join('') +
            '</div>' +

            '<h3 style="margin:0 0 6px;font-size:0.96rem">3. ملاحظة التذكرة (اختياري)</h3>' +
            '<textarea id="ticket-notes" class="notes-textarea" style="min-height:80px;margin-bottom:14px" placeholder="اكتب ملخص السبب والحل والتحقق كما في بيئة العمل...">' + UI.escapeHtml(draft.notes) + '</textarea>' +

            '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
              (!draft.graded
                ? '<button type="button" class="btn btn-primary" id="btn-grade-ticket">تصحيح التذكرة</button>'
                : '<button type="button" class="btn btn-secondary" id="btn-retry-ticket">إعادة المحاولة</button>') +
            '</div>' +
            feedbackHtml +
          '</div>'
        ) : '<div class="empty-state">لا توجد تذاكر في هذا التصنيف.</div>') +
      '</div>'
    );
  }

  /* ========================================================================
     VIEW 5: INTERVIEW PREP LAB
     ======================================================================== */
  function renderInterviews() {
    const cats = ['الكل'].concat(Array.from(new Set(DATA.interviews.map(i => i.category))));
    const filtered = DATA.interviews.filter(i => interviewCategory === 'الكل' || i.category === interviewCategory);
    if (interviewIdx >= filtered.length) interviewIdx = 0;
    const masteredCount = Object.values(state.interviewMastered).filter(Boolean).length;

    let bodyHtml = '';
    if (interviewMode === 'flashcards') {
      const card = filtered[interviewIdx];
      const isMastered = card && !!state.interviewMastered[card.id];
      bodyHtml = card ? (
        '<div class="flashcard">' +
          '<div>' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:14px">' +
              '<div style="display:flex;gap:6px"><span class="badge badge-accent">' + UI.escapeHtml(card.category) + '</span><span class="badge">' + UI.escapeHtml(card.difficulty) + '</span></div>' +
              '<span style="font-size:0.82rem;color:var(--text-muted)" dir="ltr">' + (interviewIdx + 1) + ' / ' + filtered.length + '</span>' +
            '</div>' +
            '<div class="flashcard-q">' + UI.fmt(card.question) + '</div>' +
          '</div>' +
          (interviewRevealed
            ? '<div class="flashcard-answer">' +
                '<div style="font-size:0.82rem;font-weight:700;color:var(--success);margin-bottom:6px">الإجابة النموذجية</div>' +
                '<p style="margin:0 0 12px;color:var(--text)">' + UI.fmt(card.answer) + '</p>' +
                '<div class="callout callout-info" style="margin:0">' +
                  '<div class="callout-title">ما الذي يبحث عنه المُحاور؟</div>' +
                  '<p style="margin:0;font-size:0.88rem">' + UI.fmt(card.interviewerLooksFor) + '</p>' +
                '</div>' +
              '</div>'
            : '<div style="text-align:center;padding:12px 0"><button type="button" class="btn btn-primary" id="btn-reveal-answer">إظهار الإجابة النموذجية</button></div>') +
        '</div>' +
        '<div class="flashcard-controls">' +
          '<button type="button" class="btn btn-secondary" id="btn-int-prev"' + (interviewIdx === 0 ? ' disabled' : '') + '>→ السابق</button>' +
          '<button type="button" class="btn ' + (isMastered ? 'btn-success' : 'btn-secondary') + '" data-toggle-mastered="' + card.id + '">' +
            (isMastered ? '✓ أتقنت هذا السؤال' : 'تحديد كـ «أتقنته»') +
          '</button>' +
          '<button type="button" class="btn btn-secondary" id="btn-int-next"' + (interviewIdx >= filtered.length - 1 ? ' disabled' : '') + '>التالي ←</button>' +
        '</div>'
      ) : '<div class="empty-state">لا توجد أسئلة في هذا التصنيف.</div>';
    } else {
      // Self-check Quiz mode
      let scoreHtml = '';
      if (interviewQuizGraded) {
        const correct = filtered.filter(q => interviewQuizAnswers[q.id] === q.correctIndex).length;
        const pct = Math.round((correct / Math.max(1, filtered.length)) * 100);
        scoreHtml =
          '<div class="quiz-score-banner" style="background:var(--' + (pct >= 70 ? 'success' : 'warning') + '-soft);border-color:var(--' + (pct >= 70 ? 'success' : 'warning') + '-border)">' +
            '<strong>نتيجتك في اختبار المقابلات: <span dir="ltr">' + correct + '/' + filtered.length + ' (' + pct + '%)</span></strong>' +
            '<button type="button" class="btn btn-secondary btn-sm" id="btn-int-quiz-reset">إعادة المحاولة</button>' +
          '</div>';
      }
      bodyHtml = scoreHtml + filtered.map((q, qi) => {
        const picked = interviewQuizAnswers[q.id];
        return (
          '<div class="quiz-q-card">' +
            '<div style="display:flex;gap:6px;margin-bottom:8px"><span class="badge badge-accent">' + UI.escapeHtml(q.category) + '</span><span class="badge">' + (qi + 1) + '</span></div>' +
            '<div class="quiz-q-text">' + UI.fmt(q.question) + '</div>' +
            '<div class="option-group" style="margin-bottom:0">' +
              q.quizOptions.map((opt, oi) => {
                let cls = '';
                if (interviewQuizGraded) {
                  if (oi === q.correctIndex) cls = ' correct';
                  else if (picked === oi) cls = ' wrong';
                }
                return (
                  '<label class="option-row' + cls + '">' +
                    '<input type="radio" name="iq-' + q.id + '" data-iq-id="' + q.id + '" data-iq-idx="' + oi + '"' + (picked === oi ? ' checked' : '') + (interviewQuizGraded ? ' disabled' : '') + ' />' +
                    '<span>' + UI.fmt(opt) + '</span>' +
                  '</label>'
                );
              }).join('') +
            '</div>' +
            (interviewQuizGraded ? '<div class="quiz-explain">' + UI.fmt(q.interviewerLooksFor) + '</div>' : '') +
          '</div>'
        );
      }).join('') +
      (!interviewQuizGraded ? '<button type="button" class="btn btn-primary" id="btn-int-quiz-grade">تصحيح اختبار المقابلات</button>' : '');
    }

    return (
      '<h1 class="page-title">مختبر المقابلات (<span class="ltr-inline">Interview Prep</span>)</h1>' +
      '<p class="page-subtitle">تدريب تقني وسلوكي شامل بوضعي البطاقات التعليمية والاختبار الذاتي. الأسئلة التي أتقنتها: ' + masteredCount + '/' + DATA.interviews.length + '</p>' +

      '<div class="toolbar">' +
        '<div class="filter-pills">' +
          '<button type="button" class="pill' + (interviewMode === 'flashcards' ? ' active' : '') + '" data-int-mode="flashcards">بطاقات تعليمية</button>' +
          '<button type="button" class="pill' + (interviewMode === 'quiz' ? ' active' : '') + '" data-int-mode="quiz">وضع الاختبار الذاتي</button>' +
        '</div>' +
        '<div class="filter-pills">' +
          cats.map(c => '<button type="button" class="pill' + (interviewCategory === c ? ' active' : '') + '" data-int-cat="' + UI.escapeHtml(c) + '">' + UI.escapeHtml(c) + '</button>').join('') +
        '</div>' +
      '</div>' +

      bodyHtml
    );
  }

  /* ========================================================================
     VIEW 6: WEEKLY QUIZZES
     ======================================================================== */
  function renderQuizzes() {
    const questions = DATA.quizzes[activeQuizWeek] || [];
    const saved = state.quizScores[activeQuizWeek];
    const draft = quizDraftAnswers[activeQuizWeek] || {};
    const graded = !!quizGradedWeek[activeQuizWeek];
    const weekObj = DATA.weeks.find(w => w.id === activeQuizWeek);

    let scoreBanner = '';
    if (graded) {
      const ok = questions.filter((q, i) => draft[i] === q.answer).length;
      const pct = Math.round((ok / Math.max(1, questions.length)) * 100);
      scoreBanner =
        '<div class="quiz-score-banner" style="background:var(--' + (pct >= 60 ? 'success' : 'warning') + '-soft);border-color:var(--' + (pct >= 60 ? 'success' : 'warning') + '-border)">' +
          '<div><strong>درجة الأسبوع ' + activeQuizWeek + ': <span dir="ltr">' + ok + '/' + questions.length + ' (' + pct + '%)</span></strong>' +
          (saved ? '<div style="font-size:0.8rem;color:var(--text-secondary)">أفضل درجة محفوظة: ' + saved.best + '% • عدد المحاولات: ' + saved.attempts + '</div>' : '') +
          '</div>' +
          '<button type="button" class="btn btn-secondary btn-sm" id="btn-quiz-retry">إعادة الاختبار</button>' +
        '</div>';
    } else if (saved) {
      scoreBanner =
        '<div class="card-subtle" style="margin-bottom:16px;font-size:0.86rem">' +
          'أفضل نتيجة سابقة لهذا الأسبوع: <strong dir="ltr">' + saved.best + '%</strong> • آخر نتيجة: <strong dir="ltr">' + saved.latest + '%</strong> • المحاولات: ' + saved.attempts +
        '</div>';
    }

    return (
      '<h1 class="page-title">الاختبارات الأسبوعية</h1>' +
      '<p class="page-subtitle">اختبر استيعابك بعد كل أسبوع عبر أسئلة اختيار من متعدد ومواقف عملية مع شرح فوري للإجابة الصحيحة.</p>' +

      '<div class="toolbar">' +
        '<div class="filter-pills">' +
          DATA.weeks.map(w => {
            const sc = state.quizScores[w.id];
            return '<button type="button" class="pill' + (activeQuizWeek === w.id ? ' active' : '') + '" data-select-quiz-week="' + w.id + '">أسبوع ' + w.id + (sc ? ' (' + sc.best + '%)' : '') + '</button>';
          }).join('') +
        '</div>' +
      '</div>' +

      '<h2 class="section-heading">اختبار الأسبوع ' + activeQuizWeek + (weekObj ? ': ' + UI.escapeHtml(weekObj.title) : '') + '</h2>' +
      scoreBanner +

      questions.map((q, qi) => {
        const picked = draft[qi];
        return (
          '<div class="quiz-q-card">' +
            '<div class="quiz-q-text">' + (qi + 1) + '. ' + UI.fmt(q.q) + '</div>' +
            '<div class="option-group" style="margin-bottom:0">' +
              q.options.map((opt, oi) => {
                let cls = '';
                if (graded) {
                  if (oi === q.answer) cls = ' correct';
                  else if (picked === oi) cls = ' wrong';
                }
                return (
                  '<label class="option-row' + cls + '">' +
                    '<input type="radio" name="wq-' + activeQuizWeek + '-' + qi + '" data-wq-idx="' + qi + '" data-wq-opt="' + oi + '"' + (picked === oi ? ' checked' : '') + (graded ? ' disabled' : '') + ' />' +
                    '<span>' + UI.fmt(opt) + '</span>' +
                  '</label>'
                );
              }).join('') +
            '</div>' +
            (graded ? '<div class="quiz-explain"><strong>التفسير:</strong> ' + UI.fmt(q.explain) + '</div>' : '') +
          '</div>'
        );
      }).join('') +

      (!graded
        ? '<button type="button" class="btn btn-primary" id="btn-grade-quiz">تصحيح الاختبار وحفظ النتيجة</button>'
        : '')
    );
  }

  /* ========================================================================
     GLOBAL EVENT DELEGATION
     ======================================================================== */
  document.addEventListener('click', (e) => {
    const t = e.target;

    // Brand home
    if (t.closest('#brand-home')) {
      navigate('dashboard');
      return;
    }

    // Mobile menu toggle
    if (t.closest('#menu-toggle')) {
      document.getElementById('sidebar').classList.toggle('open');
      document.getElementById('sidebar-backdrop').classList.toggle('open');
      return;
    }
    if (t.id === 'sidebar-backdrop') {
      closeMobileSidebar();
      return;
    }

    // Theme toggle
    if (t.closest('#theme-toggle')) {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      STORE.save(state);
      applyTheme();
      return;
    }

    // Top / Mobile Nav tabs
    const navBtn = t.closest('.nav-tab[data-view]');
    if (navBtn) {
      navigate(navBtn.getAttribute('data-view'));
      return;
    }

    const goView = t.closest('[data-go-view]');
    if (goView) {
      navigate(goView.getAttribute('data-go-view'));
      return;
    }

    // Sidebar week accordion
    const wkBtn = t.closest('[data-toggle-week]');
    if (wkBtn) {
      const wid = Number(wkBtn.getAttribute('data-toggle-week'));
      openWeeks[wid] = !openWeeks[wid];
      renderSidebar();
      return;
    }

    // Open lesson
    const lsBtn = t.closest('[data-open-lesson]');
    if (lsBtn) {
      navigate('lesson', { lessonId: lsBtn.getAttribute('data-open-lesson') });
      return;
    }

    // Open quiz
    const qzBtn = t.closest('[data-open-quiz]');
    if (qzBtn) {
      navigate('quizzes', { quizWeek: Number(qzBtn.getAttribute('data-open-quiz')) });
      return;
    }

    // Toggle lesson complete
    const tcBtn = t.closest('#btn-toggle-complete');
    if (tcBtn) {
      const id = tcBtn.getAttribute('data-lesson-id');
      state.completedLessons[id] = !state.completedLessons[id];
      STORE.save(state);
      UI.showToast(state.completedLessons[id] ? 'تم تحديد الدرس كمكتمل' : 'تم إلغاء تحديد الدرس');
      renderSidebar();
      renderMain();
      return;
    }

    // Export / Import / Reset JSON
    if (t.closest('#btn-export-json')) {
      STORE.exportJSON(state);
      UI.showToast('تم تصدير ملف التقدم (JSON)');
      return;
    }
    if (t.closest('#btn-import-json')) {
      const inp = document.getElementById('import-file-input');
      if (inp) { inp.value = ''; inp.click(); }
      return;
    }
    if (t.closest('#btn-reset-progress')) {
      UI.showConfirm(
        'إعادة ضبط التقدم',
        'سيؤدي هذا إلى مسح جميع الدروس المكتملة والملاحظات ونتائج الاختبارات والتذاكر المحفوظة في المتصفح. هل أنت متأكد؟',
        () => {
          state = STORE.reset();
          ticketSelection = {};
          quizDraftAnswers = {};
          quizGradedWeek = {};
          applyTheme();
          renderSidebar();
          renderMain();
          UI.showToast('تمت إعادة ضبط التقدم');
        },
        'نعم، إعادة الضبط'
      );
      return;
    }

    // Copy buttons
    const copyCmd = t.closest('[data-copy-cmd]');
    if (copyCmd) {
      UI.copyText(copyCmd.getAttribute('data-copy-cmd')).then(() => UI.showToast('تم نسخ الأمر'));
      return;
    }
    const copyMini = t.closest('[data-copy-target]');
    if (copyMini) {
      const el = document.getElementById(copyMini.getAttribute('data-copy-target'));
      if (el) UI.copyText(el.textContent).then(() => UI.showToast('تم نسخ النص'));
      return;
    }

    // Command category filter
    const cc = t.closest('[data-cmd-cat]');
    if (cc) {
      cmdCategory = cc.getAttribute('data-cmd-cat');
      renderMain();
      return;
    }

    // Ticket simulator actions
    const tl = t.closest('[data-ticket-level]');
    if (tl) {
      ticketLevelFilter = tl.getAttribute('data-ticket-level');
      renderMain();
      return;
    }
    const stBtn = t.closest('[data-select-ticket]');
    if (stBtn) {
      activeTicketId = stBtn.getAttribute('data-select-ticket');
      renderMain();
      return;
    }
    if (t.closest('#btn-grade-ticket')) {
      const active = DATA.tickets.find(x => x.id === activeTicketId);
      if (!active) return;
      const draft = getTicketDraft(active);
      if (draft.diagnosis === null) {
        UI.showToast('اختر التشخيص الجذري أولاً');
        return;
      }
      draft.graded = true;
      const diagOk = draft.diagnosis === active.correctDiagnosis;
      const totalRightSteps = active.steps.filter(s => s.correct).length;
      let stepHits = 0;
      let stepPenalties = 0;
      active.steps.forEach((st, i) => {
        const picked = !!draft.steps[i];
        if (st.correct && picked) stepHits++;
        if (!st.correct && picked) stepPenalties++;
      });
      const finalScore = Math.round((diagOk ? 40 : 0) + Math.max(0, (stepHits - stepPenalties * 0.5) / Math.max(1, totalRightSteps)) * 60);
      const prev = state.solvedTickets[active.id];
      state.solvedTickets[active.id] = {
        score: finalScore,
        best: prev ? Math.max(prev.best, finalScore) : finalScore,
        attempts: prev ? prev.attempts + 1 : 1,
        diagnosisOk: diagOk,
        notes: draft.notes || ''
      };
      STORE.save(state);
      renderSidebar();
      renderMain();
      UI.showToast('تم تصحيح التذكرة: ' + finalScore + '%');
      return;
    }
    if (t.closest('#btn-retry-ticket')) {
      const active = DATA.tickets.find(x => x.id === activeTicketId);
      if (active) {
        ticketSelection[active.id] = { diagnosis: null, steps: {}, notes: (ticketSelection[active.id] && ticketSelection[active.id].notes) || '', graded: false };
        renderMain();
      }
      return;
    }

    // Interview actions
    const im = t.closest('[data-int-mode]');
    if (im) {
      interviewMode = im.getAttribute('data-int-mode');
      interviewRevealed = false;
      renderMain();
      return;
    }
    const ic = t.closest('[data-int-cat]');
    if (ic) {
      interviewCategory = ic.getAttribute('data-int-cat');
      interviewIdx = 0;
      interviewRevealed = false;
      interviewQuizGraded = false;
      renderMain();
      return;
    }
    if (t.closest('#btn-reveal-answer')) {
      interviewRevealed = true;
      renderMain();
      return;
    }
    if (t.closest('#btn-int-prev')) {
      if (interviewIdx > 0) { interviewIdx--; interviewRevealed = false; renderMain(); }
      return;
    }
    if (t.closest('#btn-int-next')) {
      interviewIdx++;
      interviewRevealed = false;
      renderMain();
      return;
    }
    const mast = t.closest('[data-toggle-mastered]');
    if (mast) {
      const id = mast.getAttribute('data-toggle-mastered');
      state.interviewMastered[id] = !state.interviewMastered[id];
      STORE.save(state);
      renderMain();
      return;
    }
    if (t.closest('#btn-int-quiz-grade')) {
      interviewQuizGraded = true;
      renderMain();
      return;
    }
    if (t.closest('#btn-int-quiz-reset')) {
      interviewQuizAnswers = {};
      interviewQuizGraded = false;
      renderMain();
      return;
    }

    // Weekly Quizzes actions
    const sw = t.closest('[data-select-quiz-week]');
    if (sw) {
      activeQuizWeek = Number(sw.getAttribute('data-select-quiz-week'));
      renderSidebar();
      renderMain();
      return;
    }
    if (t.closest('#btn-grade-quiz')) {
      const questions = DATA.quizzes[activeQuizWeek] || [];
      const draft = quizDraftAnswers[activeQuizWeek] || {};
      const answeredCount = Object.keys(draft).length;
      if (answeredCount < questions.length) {
        UI.showToast('أجب عن جميع الأسئلة (' + answeredCount + '/' + questions.length + ') قبل التصحيح');
        return;
      }
      const ok = questions.filter((q, i) => draft[i] === q.answer).length;
      const pct = Math.round((ok / Math.max(1, questions.length)) * 100);
      const prev = state.quizScores[activeQuizWeek];
      state.quizScores[activeQuizWeek] = {
        best: prev ? Math.max(prev.best, pct) : pct,
        latest: pct,
        attempts: prev ? prev.attempts + 1 : 1
      };
      quizGradedWeek[activeQuizWeek] = true;
      STORE.save(state);
      renderSidebar();
      renderMain();
      UI.showToast('تم حفظ نتيجة الاختبار: ' + pct + '%');
      return;
    }
    if (t.closest('#btn-quiz-retry')) {
      quizDraftAnswers[activeQuizWeek] = {};
      quizGradedWeek[activeQuizWeek] = false;
      renderMain();
      return;
    }
  });

  // Change events (checkboxes, radios, file import)
  document.addEventListener('change', (e) => {
    const t = e.target;

    // Lesson checklist
    if (t.hasAttribute('data-check-lesson')) {
      const lid = t.getAttribute('data-check-lesson');
      const idx = t.getAttribute('data-check-idx');
      state.checklists[lid] = state.checklists[lid] || {};
      state.checklists[lid][idx] = t.checked;
      STORE.save(state);
      const row = t.closest('.checklist-item');
      if (row) row.classList.toggle('checked', t.checked);
      renderSidebar();
      return;
    }

    // Ticket diagnosis radio
    if (t.hasAttribute('data-ticket-diag')) {
      const active = DATA.tickets.find(x => x.id === activeTicketId);
      if (active) getTicketDraft(active).diagnosis = Number(t.getAttribute('data-ticket-diag'));
      return;
    }

    // Ticket steps checkbox
    if (t.hasAttribute('data-ticket-step')) {
      const active = DATA.tickets.find(x => x.id === activeTicketId);
      if (active) getTicketDraft(active).steps[t.getAttribute('data-ticket-step')] = t.checked;
      return;
    }

    // Interview quiz radio
    if (t.hasAttribute('data-iq-id')) {
      interviewQuizAnswers[t.getAttribute('data-iq-id')] = Number(t.getAttribute('data-iq-idx'));
      return;
    }

    // Weekly quiz radio
    if (t.hasAttribute('data-wq-idx')) {
      quizDraftAnswers[activeQuizWeek] = quizDraftAnswers[activeQuizWeek] || {};
      quizDraftAnswers[activeQuizWeek][t.getAttribute('data-wq-idx')] = Number(t.getAttribute('data-wq-opt'));
      return;
    }

    // Import JSON file
    if (t.id === 'import-file-input' && t.files && t.files[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          state = STORE.importJSON(String(reader.result || ''));
          applyTheme();
          renderSidebar();
          renderMain();
          UI.showToast('تم استيراد التقدم بنجاح');
        } catch (err) {
          UI.showToast('تعذّر قراءة ملف JSON');
        }
      };
      reader.readAsText(t.files[0]);
    }
  });

  // Live input events (notes auto-save & command search)
  let noteTimer = null;
  document.addEventListener('input', (e) => {
    const t = e.target;

    if (t.id === 'lesson-notes') {
      const lid = t.getAttribute('data-notes-lesson');
      const ind = document.getElementById('notes-save-indicator');
      if (ind) ind.textContent = 'جارٍ الحفظ...';
      if (noteTimer) clearTimeout(noteTimer);
      noteTimer = setTimeout(() => {
        state.notes[lid] = t.value;
        STORE.save(state);
        if (ind) ind.textContent = 'محفوظ ✓';
      }, 220);
      return;
    }

    if (t.id === 'ticket-notes') {
      const active = DATA.tickets.find(x => x.id === activeTicketId);
      if (active) {
        const d = getTicketDraft(active);
        d.notes = t.value;
        if (state.solvedTickets[active.id]) {
          state.solvedTickets[active.id].notes = t.value;
          STORE.save(state);
        }
      }
      return;
    }

    if (t.id === 'cmd-search') {
      cmdSearch = t.value;
      const pos = t.selectionStart;
      renderMain();
      const restored = document.getElementById('cmd-search');
      if (restored) {
        restored.focus();
        try { restored.setSelectionRange(pos, pos); } catch (_) {}
      }
    }
  });

  // Initialize App
  applyTheme();
  renderSidebar();
  renderMain();
})();

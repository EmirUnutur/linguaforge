/**
 * 3–8. Sınıf Ders Stüdyosu — Lean Coordinator (iPadOS Classroom Rail Architecture)
 * 5 Crystal-Clear Stops on Left Navigation Rail (Bottom Bar on Portrait/Mobile):
 *   1) 📖 Konu     — İnteraktif Konu Anlatım Slaytı & Tek Sayfa Özet (teacherPlan.js)
 *   2) 📚 Kelime   — Birleşik Kelime Stüdyosu: Sahne, Galeri, 3D Kart, Eşleştir, Yazım, Bağlam, Test (teacherVocab.js)
 *   3) 🎲 Oyunlar  — Kutu Oyunu, Cümle Tahtası & Sıralı Test (teacherPractice.js)
 *   4) 💬 Konuşma  — Konuşma Çarkı & Diyalog Kartları
 *   5) 🖍️ Tahta    — Tam Genişlik Dokunmatik Beyaz Tahta
 * + Single 56px Top Strip: [🏫 3. Sınıf · Ünite 2 ▾] + ◀/▶ + [⭐] + [👤 Araçlar Çekmecesi]
 * Not: Seslendirme (TTS) içermez. Tamamen öğrenci odaklıdır.
 */
import { TEACHER_BANDS, getTeacherBand, normalizeTeacherBandId } from '../data/teacherCurriculum.js';
import {
  loadTeacherStore,
  saveTeacherStore,
  getActiveStudent,
  addStudentProfile,
  deleteStudentProfile,
  resetStudentLesson,
} from '../engine/teacherStorage.js';
import { openPrintableWorksheet } from '../engine/worksheetPrint.js';
import { playSfx } from '../engine/audio.js';
import { esc } from '../engine/ui.js';
import { renderPlanTab, bindPlanTabEvents, resetPlanSlidesForUnit } from './teacherPlan.js';
import { renderVocabStudioTab, bindVocabStudioEvents, rebuildVocabStudio, focusWordInSpotlight } from './teacherVocab.js';
import { renderPracticeTab, bindPracticeTabEvents, rebuildPracticeDecks } from './teacherPractice.js';
import { renderGrammarView, setGrammarPresetLevel } from './grammar.js';
import { openCurriculumPickerModal } from './teacherCurriculumPicker.js';
import { renderClassroomDrawer } from './teacherDrawer.js';

const store = loadTeacherStore();

const ui = {
  tab: 'plan', // 'plan' | 'vocab' | 'practice' | 'speaking' | 'board'
  activePlanUnitId: null,
  drawerOpen: false,
  showAddStudentForm: false,
  // Live timer (seconds)
  timerPresetMin: 40,
  timerSecondsLeft: 40 * 60,
  timerRunning: false,
  timerIntervalId: null,
  // Speaking spinner state
  spinnerText: '',
  spinnerSpinning: false,
  // Whiteboard state
  wbColor: '#161B26',
  wbSize: 4,
  wbTool: 'pen',
  wbTemplate: 'blank',
  wbStrokes: [],
  wbStamps: [],
};

function stopTimer() {
  if (ui.timerIntervalId) {
    clearInterval(ui.timerIntervalId);
    ui.timerIntervalId = null;
  }
  ui.timerRunning = false;
}

function formatTimer(sec) {
  const s = Math.max(0, sec);
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

function getAllCardsForBand(band, student) {
  const custom = (student.customCards || []).filter((c) => !c.bandId || c.bandId === band.id);
  return [...custom, ...band.flashcards];
}

function filterByUnit(items, student) {
  if (student.unitId === 'ALL') return [...items];
  return items.filter((item) => item.unitId === student.unitId || item.unitId === 'custom');
}

function rebuildDecks(band, student) {
  if (!band.units.some((u) => u.id === ui.activePlanUnitId)) {
    ui.activePlanUnitId = student.unitId !== 'ALL' ? student.unitId : band.units[0]?.id || null;
  }
  rebuildVocabStudio(band, student, getAllCardsForBand, filterByUnit);
  rebuildPracticeDecks(band, student, filterByUnit);
}

export function setTeacherBand(bandId, unitId = null) {
  const cleanId = normalizeTeacherBandId(bandId);
  if (TEACHER_BANDS.some((b) => b.id === cleanId)) {
    const student = getActiveStudent(store);
    const band = getTeacherBand(cleanId);
    student.bandId = cleanId;
    student.unitId = unitId && (unitId === 'ALL' || band.units.some((u) => u.id === unitId)) ? unitId : band.units[0]?.id || 'ALL';
    saveTeacherStore(store);
    ui.activePlanUnitId = student.unitId !== 'ALL' ? student.unitId : band.units[0]?.id || null;
    resetPlanSlidesForUnit(ui.activePlanUnitId);
    ui.spinnerText = '';
    rebuildDecks(band, student);
  }
}

export function setTeacherTab(tabId) {
  const valid = ['plan', 'grammar', 'vocab', 'practice', 'speaking', 'board'];
  if (valid.includes(tabId)) {
    ui.tab = tabId;
    if (tabId === 'grammar') {
      const student = getActiveStudent(store);
      const band = getTeacherBand(student.bandId);
      setGrammarPresetLevel(band.cefr);
    }
  }
}

export function getTeacherNavState() {
  const student = getActiveStudent(store);
  const band = getTeacherBand(student.bandId);
  const allCards = getAllCardsForBand(band, student);
  const retryCount = allCards.filter((c) => student.retryCardIds.includes(c.id)).length;
  return { activeTab: ui.tab, retryCount, band, student };
}

export function cleanupTeacherView() {
  stopTimer();
  ui.drawerOpen = false;
}

export function renderTeacherView(container, ctx, { rebuild = true } = {}) {
  const student = getActiveStudent(store);
  const band = getTeacherBand(student.bandId);

  if (rebuild || !ui.activePlanUnitId) {
    rebuildDecks(band, student);
  }

  renderTopClassroomStrip(container, ctx, band, student);

  if (ui.tab === 'grammar') {
    container.innerHTML = `<div class="classroom-stage" id="classroomStage"></div>`;
    const stageEl = container.querySelector('#classroomStage');
    renderGrammarView(stageEl, ctx, {
      onAwardReward: (stars) => {
        student.stars += stars;
        saveTeacherStore(store);
        const valEl = document.getElementById('topbarStarVal');
        if (valEl) valEl.textContent = `⭐ ${student.stars}`;
      },
    });
  } else {
    container.innerHTML = `<div class="classroom-stage" id="classroomStage">${renderActiveTab(band, student)}</div>`;
    bindActiveTabEvents(container, ctx, band, student);
  }

  if (ui.drawerOpen) {
    openOrRefreshDrawer(container, ctx, band, student);
  } else {
    ctx.closeDrawer();
  }
}

/* ==================== SINGLE 56PX CONTEXTUAL TOP STRIP ==================== */
function renderTopClassroomStrip(container, ctx, band, student) {
  const activeUnit =
    student.unitId !== 'ALL'
      ? band.units.find((u) => u.id === student.unitId)
      : band.units.find((u) => u.id === ui.activePlanUnitId) || band.units[0];

  const unitLabel =
    student.unitId === 'ALL'
      ? `Tüm Üniteler (${band.units.length})`
      : activeUnit
      ? `Ü${activeUnit.number}: ${activeUnit.trTitle}`
      : 'Ünite Seç';

  ctx.topbarContextEl.innerHTML = `
    <div class="classroom-breadcrumb-bar">
      <button type="button" class="curriculum-trigger-btn" id="openCurriculumPickerBtn" title="Sınıf veya ünite değiştir">
        <span class="curriculum-grade-tag">${esc(band.shortLabel)}</span>
        <span class="curriculum-unit-name">${activeUnit && student.unitId !== 'ALL' ? `${activeUnit.emoji} ` : ''}${esc(unitLabel)}</span>
        <span class="curriculum-caret" aria-hidden="true">▾</span>
      </button>

      <div class="unit-stepper-group" aria-label="Önceki veya sonraki ünite">
        <button type="button" class="icon-btn compact-step" id="prevUnitBtn" title="Önceki ünite" aria-label="Önceki ünite">◀</button>
        <button type="button" class="icon-btn compact-step" id="nextUnitBtn" title="Sonraki ünite" aria-label="Sonraki ünite">▶</button>
      </div>
    </div>
  `;

  ctx.topbarClassroomActionsEl.innerHTML = `
    <button type="button" class="topbar-star-btn" id="quickStarBtn" title="Hızlı +1 Yıldız ver">
      <span id="topbarStarVal">⭐ ${student.stars}</span>
    </button>
    <button type="button" class="topbar-drawer-btn" id="openClassroomDrawerBtn" title="Öğrenci profili, süre, ödev ve PDF araçları">
      <span>👤 ${esc(student.name)}</span>
      <span class="drawer-btn-sub">· Araçlar</span>
    </button>
  `;

  ctx.topbarContextEl.querySelector('#openCurriculumPickerBtn')?.addEventListener('click', () => {
    playSfx('click', ctx.state.settings.sound);
    openCurriculumPickerModal({
      openModal: ctx.openModal,
      closeModal: ctx.closeModal,
      activeBandId: band.id,
      activeUnitId: student.unitId,
      student,
      getAllCardsForBand,
      onPick: (pickedBandId, pickedUnitId) => {
        setTeacherBand(pickedBandId, pickedUnitId);
        playSfx('click', ctx.state.settings.sound);
        renderTeacherView(container, ctx, { rebuild: true });
        ctx.refreshChrome();
      },
    });
  });

  const stepUnit = (delta) => {
    const curId = student.unitId !== 'ALL' ? student.unitId : ui.activePlanUnitId || band.units[0]?.id;
    const curIdx = Math.max(0, band.units.findIndex((u) => u.id === curId));
    const nextUnit = band.units[(curIdx + delta + band.units.length) % band.units.length];
    if (!nextUnit) return;
    student.unitId = nextUnit.id;
    ui.activePlanUnitId = nextUnit.id;
    resetPlanSlidesForUnit(nextUnit.id);
    saveTeacherStore(store);
    playSfx('click', ctx.state.settings.sound);
    renderTeacherView(container, ctx, { rebuild: true });
    ctx.refreshChrome();
  };

  ctx.topbarContextEl.querySelector('#prevUnitBtn')?.addEventListener('click', () => stepUnit(-1));
  ctx.topbarContextEl.querySelector('#nextUnitBtn')?.addEventListener('click', () => stepUnit(1));

  ctx.topbarClassroomActionsEl.querySelector('#quickStarBtn')?.addEventListener('click', () => {
    student.stars += 1;
    saveTeacherStore(store);
    playSfx('success', ctx.state.settings.sound);
    const valEl = document.getElementById('topbarStarVal');
    if (valEl) valEl.textContent = `⭐ ${student.stars}`;
    const dStar = document.getElementById('drawerStarDisplay');
    if (dStar) dStar.textContent = `⭐ ${student.stars}`;
    ctx.notify(`⭐ ${student.name} +1 Yıldız kazandı!`, 'xp');
  });

  ctx.topbarClassroomActionsEl.querySelector('#openClassroomDrawerBtn')?.addEventListener('click', () => {
    ui.drawerOpen = true;
    playSfx('click', ctx.state.settings.sound);
    openOrRefreshDrawer(container, ctx, band, student);
  });

  if (ui.timerRunning && !ui.timerIntervalId) {
    startTimerLoop(ctx);
  }
}

function openOrRefreshDrawer(container, ctx, band, student) {
  const closeFn = () => {
    ui.drawerOpen = false;
    ctx.closeDrawer();
  };

  renderClassroomDrawer({
    drawerEl: ctx.drawerEl,
    drawerBackdropEl: ctx.drawerBackdropEl,
    store,
    band,
    student,
    ui,
    formatTimer,
    getAllCardsForBand,
    onClose: closeFn,
    onSelectStudent: (id) => {
      store.activeStudentId = id;
      saveTeacherStore(store);
      ui.showAddStudentForm = false;
      playSfx('click', ctx.state.settings.sound);
      renderTeacherView(container, ctx, { rebuild: true });
      ctx.refreshChrome();
    },
    onToggleAddStudent: () => {
      ui.showAddStudentForm = !ui.showAddStudentForm;
      openOrRefreshDrawer(container, ctx, band, student);
    },
    onCreateStudent: ({ name, bandId }) => {
      const created = addStudentProfile(store, { name, bandId });
      ui.showAddStudentForm = false;
      playSfx('success', ctx.state.settings.sound);
      ctx.notify(`👤 “${created.name}” oluşturuldu!`, 'xp');
      renderTeacherView(container, ctx, { rebuild: true });
      ctx.refreshChrome();
    },
    onDeleteStudent: () => {
      if (!window.confirm(`“${student.name}” profili ve ders geçmişi silinsin mi?`)) return;
      deleteStudentProfile(store, student.id);
      ui.showAddStudentForm = false;
      renderTeacherView(container, ctx, { rebuild: true });
      ctx.refreshChrome();
    },
    onAddStar: (n) => {
      student.stars += n;
      saveTeacherStore(store);
      playSfx(n >= 3 ? 'combo' : 'success', ctx.state.settings.sound);
      const valEl = document.getElementById('topbarStarVal');
      if (valEl) valEl.textContent = `⭐ ${student.stars}`;
      const dStar = document.getElementById('drawerStarDisplay');
      if (dStar) dStar.textContent = `⭐ ${student.stars}`;
      ctx.notify(`⭐ ${student.name} +${n} Yıldız!`, 'xp');
    },
    onToggleTimer: () => {
      if (ui.timerRunning) stopTimer();
      else {
        ui.timerRunning = true;
        startTimerLoop(ctx);
      }
      openOrRefreshDrawer(container, ctx, band, student);
    },
    onResetTimer: () => {
      stopTimer();
      ui.timerPresetMin = ui.timerPresetMin === 40 ? 50 : 40;
      ui.timerSecondsLeft = ui.timerPresetMin * 60;
      ctx.notify(`⏱ Ders sayacı ${ui.timerPresetMin} dakikaya ayarlandı.`);
      openOrRefreshDrawer(container, ctx, band, student);
    },
    onHomeworkChange: (val) => {
      student.homeworkText = val;
      saveTeacherStore(store);
    },
    onNoteChange: (val) => {
      student.teacherNotes = val;
      saveTeacherStore(store);
    },
    onQuickHomework: (text) => {
      if (!text) return;
      student.homeworkText = student.homeworkText ? `${student.homeworkText}\n• ${text}` : `• ${text}`;
      saveTeacherStore(store);
      openOrRefreshDrawer(container, ctx, band, student);
    },
    onCopyReport: async () => {
      const allCards = getAllCardsForBand(band, student);
      const knownCount = allCards.filter((c) => student.knownCardIds.includes(c.id)).length;
      const retryWords = allCards.filter((c) => student.retryCardIds.includes(c.id)).map((c) => `${c.en} (${c.tr})`);
      const solvedExCount = band.exercises.filter((e) => student.solvedExerciseIds.includes(e.id)).length;
      const solvedBCount = band.builders.filter((b) => student.solvedBuilderIds.includes(b.id)).length;
      const today = new Date().toLocaleDateString('tr-TR');

      const lines = [
        `📘 İngilizce Ders Özeti (${today})`,
        `👤 Öğrenci: ${student.name || 'Belirtilmedi'}`,
        `🎓 Seviye: ${band.title}`,
        `⭐ Kazanılan Yıldız: ${student.stars}`,
        `✅ Bilinen Kelime: ${knownCount} | 🧩 Cümle: ${solvedBCount} | 🎲 Test: ${solvedExCount}`,
        retryWords.length ? `🔁 Tekrar Edilecekler: ${retryWords.join(', ')}` : '🌟 Çalışılan tüm kelimeler pekiştirildi!',
        student.homeworkText ? `📝 Ev Ödevi:\n${student.homeworkText}` : '',
        student.teacherNotes ? `💬 Ders Notu:\n${student.teacherNotes}` : '',
      ].filter(Boolean);

      const reportText = lines.join('\n');
      try {
        await navigator.clipboard.writeText(reportText);
        playSfx('success', ctx.state.settings.sound);
        ctx.notify("📋 Ders özeti panoya kopyalandı! WhatsApp'a yapıştırabilirsin.", 'badge');
      } catch {
        window.prompt('Özeti kopyala:', reportText);
      }
    },
    onPrintWorksheet: () => triggerWorksheetPrint(band, student, ctx.notify),
    onSaveHistory: () => {
      const allCards = getAllCardsForBand(band, student);
      const retryWords = allCards.filter((c) => student.retryCardIds.includes(c.id)).map((c) => c.en);
      student.lessonHistory.unshift({
        id: `log-${Date.now()}`,
        date: new Date().toLocaleDateString('tr-TR'),
        bandLabel: `${band.shortLabel} (${band.cefr})`,
        stars: student.stars,
        masteredCount: allCards.filter((c) => student.knownCardIds.includes(c.id)).length,
        solvedCount: band.exercises.filter((e) => student.solvedExerciseIds.includes(e.id)).length,
        retryWords,
        homework: student.homeworkText,
        notes: student.teacherNotes,
      });
      saveTeacherStore(store);
      playSfx('success', ctx.state.settings.sound);
      ctx.notify(`💾 ${student.name} dersi geçmişe kaydedildi!`, 'xp');
      openOrRefreshDrawer(container, ctx, band, student);
    },
    onResetLesson: () => {
      if (!window.confirm(`${student.name} için bugünkü yıldızlar ve tekrar listesi sıfırlanacak (geçmiş & özel kartlar korunur). Devam edilsin mi?`)) return;
      resetStudentLesson(store);
      renderTeacherView(container, ctx, { rebuild: true });
      ctx.refreshChrome();
      ctx.notify('✨ Yeni ders için temizlendi!');
    },
    onDeleteLog: (logId) => {
      student.lessonHistory = student.lessonHistory.filter((h) => h.id !== logId);
      saveTeacherStore(store);
      openOrRefreshDrawer(container, ctx, band, student);
    },
  });
}

function startTimerLoop(ctx) {
  if (ui.timerIntervalId) clearInterval(ui.timerIntervalId);
  ui.timerIntervalId = setInterval(() => {
    if (ui.timerSecondsLeft > 0) {
      ui.timerSecondsLeft -= 1;
      const el = document.getElementById('drawerTimerReadout');
      if (el) el.textContent = `⏱ ${formatTimer(ui.timerSecondsLeft)}`;
      if (ui.timerSecondsLeft === 0) {
        stopTimer();
        playSfx('combo', ctx.state.settings.sound);
        ctx.notify('⏱ Ders süresi tamamlandı!', 'badge');
      }
    }
  }, 1000);
}

function triggerWorksheetPrint(band, student, notify) {
  const unit = band.units.find((u) => u.id === (student.unitId !== 'ALL' ? student.unitId : ui.activePlanUnitId)) || band.units[0];
  const allCards = getAllCardsForBand(band, student);
  const unitCards = unit ? allCards.filter((c) => c.unitId === unit.id || c.unitId === 'custom') : [];
  const cards = unitCards.length ? unitCards : filterByUnit(allCards, student);
  const unitEx = unit ? band.exercises.filter((e) => e.unitId === unit.id) : [];
  const exercises = unitEx.length ? unitEx : filterByUnit(band.exercises, student);
  const unitB = unit ? band.builders.filter((b) => b.unitId === unit.id) : [];
  const builders = unitB.length ? unitB : filterByUnit(band.builders, student);
  const retryCards = allCards.filter((c) => student.retryCardIds.includes(c.id));
  const ok = openPrintableWorksheet({ student, band, unit, cards, exercises, builders, retryCards });
  if (!ok) notify('⚠️ Tarayıcı açılır pencereyi engelledi; lütfen izin ver.');
}

function renderActiveTab(band, student) {
  if (ui.tab === 'plan') {
    return renderPlanTab({
      band,
      student,
      activePlanUnitId: ui.activePlanUnitId,
      getAllCardsForBand,
    });
  }
  if (ui.tab === 'vocab') {
    return renderVocabStudioTab({
      band,
      student,
      getAllCardsForBand,
      filterByUnit,
    });
  }
  if (ui.tab === 'practice') {
    return renderPracticeTab({
      band,
      student,
      filterByUnit,
    });
  }
  if (ui.tab === 'speaking') return renderSpeakingTab(band, student);
  return renderWhiteboardTab();
}

/* ==================== TAB 4: SPEAKING & PROMPT SPINNER ==================== */
function renderSpeakingTab(band, student) {
  const roleplays = filterByUnit(band.roleplays, student);

  return `
    <section class="panel mb-16 spinner-panel">
      <div class="flex-between">
        <div>
          <h3 class="panel-title">🎡 Konuşma Çarkı (${esc(band.shortLabel)})</h3>
          <span class="small muted">Çarkı çevir ve gelen soruyu İngilizce cevapla!</span>
        </div>
        <button type="button" class="btn btn-primary" id="spinPromptBtn" ${ui.spinnerSpinning ? 'disabled' : ''}>
          🎡 Çarkı Çevir!
        </button>
      </div>

      <div class="spinner-stage ${ui.spinnerSpinning ? 'spinning' : ''}" id="spinnerStage">
        ${
          ui.spinnerText
            ? `<div class="spinner-prompt-text">${esc(ui.spinnerText)}</div>`
            : `<div class="muted small">Başlamak için “🎡 Çarkı Çevir!” butonuna dokun!</div>`
        }
      </div>
    </section>

    <div class="panel-header">
      <h3 class="panel-title">💬 Diyalog & Rol Yapma Kartları (${roleplays.length} Senaryo)</h3>
      <span class="small muted">Yardımcı kalıpları kullanarak senaryoyu İngilizce canlandır</span>
    </div>

    <div class="grid-2">
      ${roleplays
        .map((rp) => {
          const unitObj = band.units.find((u) => u.id === rp.unitId);
          return `
            <article class="panel roleplay-card">
              <div class="flex-between" style="margin-bottom:10px;">
                <div class="flex-row">
                  <span style="font-size:1.5rem;">${rp.emoji}</span>
                  <h4 style="margin:0;font-size:1rem;">${esc(rp.title)}</h4>
                </div>
                ${unitObj ? `<span class="tag-chip">Ünite ${unitObj.number}</span>` : ''}
              </div>

              <div class="role-box student-role">
                <div class="role-label">🎭 Senin Görevin</div>
                <div class="small">${esc(rp.studentRole)}</div>
              </div>

              <div class="mt-12">
                <div class="small muted" style="font-weight:700;margin-bottom:6px;">💬 Yardımcı Kalıplar:</div>
                <div class="flex-row" style="gap:6px;">
                  ${rp.starters.map((s) => `<span class="collocation-pill" style="background:var(--primary-soft);color:var(--primary);border-color:transparent;">${esc(s)}</span>`).join('')}
                </div>
              </div>

              <div class="mt-12" style="border-top:1px solid var(--border);padding-top:10px;">
                <div class="small muted" style="font-weight:700;margin-bottom:5px;">Konuşma Soruları:</div>
                <ul style="margin:0;padding-left:18px;font-size:0.83rem;color:var(--ink-secondary);line-height:1.55;">
                  ${rp.questions.map((q) => `<li>${esc(q)}</li>`).join('')}
                </ul>
              </div>

              <div style="margin-top:12px;text-align:right;">
                <button type="button" class="btn btn-soft btn-sm" data-add-star="2">🌟 Tamamladım (+2 ⭐)</button>
              </div>
            </article>
          `;
        })
        .join('')}
    </div>
  `;
}

/* ==================== TAB 5: FULL-CANVAS WHITEBOARD ==================== */
function renderWhiteboardTab() {
  const colors = [
    { hex: '#161B26', name: 'Mürekkep' },
    { hex: '#185E4E', name: 'Çam Yeşili' },
    { hex: '#2563EB', name: 'Ege Mavisi' },
    { hex: '#C2410C', name: 'Toprak Kırmızı' },
    { hex: '#D97706', name: 'Hardal' },
  ];

  return `
    <section class="panel">
      <div class="wb-toolbar">
        <div class="flex-row">
          <button type="button" class="pill-btn ${ui.wbTool === 'pen' ? 'btn-soft' : ''}" data-wbtool="pen">✏️ Kalem</button>
          <button type="button" class="pill-btn ${ui.wbTool === 'highlighter' ? 'btn-soft' : ''}" data-wbtool="highlighter">🖍️ Fosforlu</button>
          <button type="button" class="pill-btn ${ui.wbTool === 'eraser' ? 'btn-soft' : ''}" data-wbtool="eraser">🧽 Silgi</button>

          <div class="wb-color-row">
            ${colors
              .map(
                (c) =>
                  `<button type="button" class="wb-swatch ${ui.wbColor === c.hex && ui.wbTool !== 'eraser' ? 'active' : ''}" data-wbcolor="${c.hex}" title="${c.name}" style="background:${c.hex};"></button>`
              )
              .join('')}
          </div>

          <select class="select-input" id="wbSizeSelect" aria-label="Kalem kalınlığı" style="padding:6px 10px;min-height:36px;">
            <option value="2.5" ${ui.wbSize === 2.5 ? 'selected' : ''}>İnce</option>
            <option value="4" ${ui.wbSize === 4 ? 'selected' : ''}>Orta</option>
            <option value="8" ${ui.wbSize === 8 ? 'selected' : ''}>Kalın</option>
          </select>
        </div>

        <div class="flex-row">
          <select class="select-input" id="wbTemplateSelect" aria-label="Tahta şablonu" style="padding:6px 10px;min-height:36px;">
            <option value="blank" ${ui.wbTemplate === 'blank' ? 'selected' : ''}>📄 Boş Tahta</option>
            <option value="timeline" ${ui.wbTemplate === 'timeline' ? 'selected' : ''}>⏳ Zaman Çizelgesi</option>
            <option value="compare" ${ui.wbTemplate === 'compare' ? 'selected' : ''}>⚖️ 2 Sütun Karşılaştırma</option>
            <option value="prepositions" ${ui.wbTemplate === 'prepositions' ? 'selected' : ''}>📦 Yer Edatları (in/on/under)</option>
          </select>
          <button type="button" class="btn btn-secondary btn-sm" id="wbUndoBtn">↶ Geri Al</button>
          <button type="button" class="btn btn-danger-soft btn-sm" id="wbClearBtn">🗑 Temizle</button>
        </div>
      </div>

      <form id="wbStampForm" class="flex-row mb-16" style="margin-top:10px;">
        <input type="text" class="text-input" id="wbStampInput" placeholder="Tahtaya metin ekle (ör. She plays football.)" style="flex:1 1 220px;" />
        <button type="submit" class="btn btn-soft btn-sm">＋ Tahtaya Yaz</button>
      </form>

      <div class="wb-canvas-wrap">
        <canvas id="teacherWhiteboardCanvas" width="960" height="480"></canvas>
      </div>
    </section>
  `;
}

function redrawWhiteboard(canvas) {
  const ctx2d = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  ctx2d.clearRect(0, 0, w, h);
  ctx2d.fillStyle = '#FFFDF9';
  ctx2d.fillRect(0, 0, w, h);

  ctx2d.fillStyle = '#E5E0D5';
  for (let gx = 24; gx < w; gx += 28) {
    for (let gy = 24; gy < h; gy += 28) {
      ctx2d.fillRect(gx, gy, 1.5, 1.5);
    }
  }

  ctx2d.save();
  ctx2d.strokeStyle = '#94A3B8';
  ctx2d.fillStyle = '#334155';
  ctx2d.lineWidth = 2;
  ctx2d.font = 'bold 18px sans-serif';

  if (ui.wbTemplate === 'timeline') {
    const midY = h * 0.52;
    ctx2d.beginPath();
    ctx2d.moveTo(60, midY);
    ctx2d.lineTo(w - 60, midY);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w - 75, midY - 10);
    ctx2d.lineTo(w - 58, midY);
    ctx2d.lineTo(w - 75, midY + 10);
    ctx2d.stroke();
    [
      { x: 180, label: 'PAST (Geçmiş)' },
      { x: w / 2, label: 'NOW (Şimdi)' },
      { x: w - 200, label: 'FUTURE (Gelecek)' },
    ].forEach((pt) => {
      ctx2d.beginPath();
      ctx2d.arc(pt.x, midY, 8, 0, Math.PI * 2);
      ctx2d.fillStyle = '#185E4E';
      ctx2d.fill();
      ctx2d.fillStyle = '#1E293B';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(pt.label, pt.x, midY - 22);
    });
  } else if (ui.wbTemplate === 'compare') {
    ctx2d.beginPath();
    ctx2d.moveTo(w / 2, 36);
    ctx2d.lineTo(w / 2, h - 36);
    ctx2d.moveTo(40, 82);
    ctx2d.lineTo(w - 40, 82);
    ctx2d.stroke();
    ctx2d.textAlign = 'center';
    ctx2d.fillText('✅ DOĞRU / DO', w * 0.25, 64);
    ctx2d.fillText("❌ YANLIŞ / DON'T", w * 0.75, 64);
  } else if (ui.wbTemplate === 'prepositions') {
    const bx = w / 2 - 90;
    const by = h / 2 - 60;
    ctx2d.fillStyle = 'rgba(24, 94, 78, 0.09)';
    ctx2d.fillRect(bx, by, 180, 120);
    ctx2d.strokeStyle = '#185E4E';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(bx, by, 180, 120);
    ctx2d.fillStyle = '#185E4E';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ON (üstünde)', w / 2, by - 18);
    ctx2d.fillText('IN (içinde)', w / 2, by + 66);
    ctx2d.fillText('UNDER (altında)', w / 2, by + 150);
    ctx2d.fillText('NEXT TO (yanında)', bx + 275, by + 66);
  }
  ctx2d.restore();

  ui.wbStamps.forEach((st) => {
    ctx2d.save();
    ctx2d.font = '700 22px "Plus Jakarta Sans", sans-serif';
    ctx2d.fillStyle = st.color;
    ctx2d.fillText(st.text, st.x, st.y);
    ctx2d.restore();
  });

  ui.wbStrokes.forEach((stroke) => {
    if (!stroke.points.length) return;
    ctx2d.save();
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    if (stroke.tool === 'eraser') {
      ctx2d.strokeStyle = '#FFFDF9';
      ctx2d.lineWidth = stroke.size * 4;
    } else if (stroke.tool === 'highlighter') {
      ctx2d.strokeStyle = stroke.color;
      ctx2d.globalAlpha = 0.28;
      ctx2d.lineWidth = stroke.size * 3.5;
    } else {
      ctx2d.strokeStyle = stroke.color;
      ctx2d.lineWidth = stroke.size;
    }
    ctx2d.beginPath();
    ctx2d.moveTo(stroke.points[0].x, stroke.points[0].y);
    for (let i = 1; i < stroke.points.length; i++) {
      ctx2d.lineTo(stroke.points[i].x, stroke.points[i].y);
    }
    ctx2d.stroke();
    ctx2d.restore();
  });
}

/* ==================== ACTIVE TAB EVENT BINDINGS ==================== */
function bindActiveTabEvents(container, ctx, band, student) {
  const { state, notify, refreshChrome } = ctx;
  const rerender = (rebuildFlag = false) => {
    renderTeacherView(container, ctx, { rebuild: rebuildFlag });
    refreshChrome();
  };

  if (ui.tab === 'plan') {
    bindPlanTabEvents({
      container,
      band,
      student,
      store,
      soundEnabled: state.settings.sound,
      saveTeacherStore,
      getAllCardsForBand,
      activePlanUnitId: ui.activePlanUnitId,
      onSelectUnit: (unitId) => {
        student.unitId = unitId;
        ui.activePlanUnitId = unitId;
        resetPlanSlidesForUnit(unitId);
        saveTeacherStore(store);
        playSfx('click', state.settings.sound);
        rerender(true);
      },
      onLaunchUnit: (unitId, targetTab) => {
        student.unitId = unitId;
        ui.activePlanUnitId = unitId;
        saveTeacherStore(store);
        const mapped = targetTab === 'quiz' || targetTab === 'builder' ? 'practice' : targetTab || 'vocab';
        setTeacherTab(mapped);
        playSfx('click', state.settings.sound);
        rerender(true);
      },
      onOpenWordInSpotlight: (unitId, cardId) => {
        student.unitId = unitId;
        ui.activePlanUnitId = unitId;
        saveTeacherStore(store);
        ui.tab = 'vocab';
        rebuildDecks(band, student);
        const scoped = filterByUnit(getAllCardsForBand(band, student), student);
        focusWordInSpotlight(cardId, scoped);
        playSfx('flip', state.settings.sound);
        rerender(false);
      },
      onPrintWorksheet: () => triggerWorksheetPrint(band, student, notify),
      notify,
      rerender,
    });
    return;
  }

  if (ui.tab === 'vocab') {
    bindVocabStudioEvents({
      container,
      band,
      student,
      store,
      soundEnabled: state.settings.sound,
      saveTeacherStore,
      getAllCardsForBand,
      filterByUnit,
      rebuildAll: () => rebuildDecks(band, student),
      notify,
      rerender,
    });
    return;
  }

  if (ui.tab === 'practice') {
    bindPracticeTabEvents({
      container,
      band,
      student,
      store,
      soundEnabled: state.settings.sound,
      saveTeacherStore,
      filterByUnit,
      notify,
      rerender,
    });
    return;
  }

  if (ui.tab === 'speaking') {
    container.querySelectorAll('[data-add-star]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const n = Number(btn.dataset.addStar) || 1;
        student.stars += n;
        saveTeacherStore(store);
        playSfx('combo', state.settings.sound);
        const valEl = document.getElementById('topbarStarVal');
        if (valEl) valEl.textContent = `⭐ ${student.stars}`;
        notify(`⭐ +${n} Yıldız kazandın!`, 'xp');
      });
    });

    container.querySelector('#spinPromptBtn')?.addEventListener('click', () => {
      if (ui.spinnerSpinning) return;
      ui.spinnerSpinning = true;
      const prompts = band.spinnerPrompts;
      let ticks = 0;
      const stage = container.querySelector('#spinnerStage');
      const spinBtn = container.querySelector('#spinPromptBtn');
      if (spinBtn) spinBtn.disabled = true;
      stage?.classList.add('spinning');

      const iv = setInterval(() => {
        const pick = prompts[Math.floor(Math.random() * prompts.length)];
        ui.spinnerText = pick;
        if (stage) stage.innerHTML = `<div class="spinner-prompt-text">${esc(pick)}</div>`;
        playSfx('click', state.settings.sound);
        ticks += 1;
        if (ticks >= 9) {
          clearInterval(iv);
          ui.spinnerSpinning = false;
          playSfx('combo', state.settings.sound);
          rerender(false);
        }
      }, 85);
    });
    return;
  }

  // Whiteboard
  const canvas = container.querySelector('#teacherWhiteboardCanvas');
  if (canvas) {
    redrawWhiteboard(canvas);
    let drawing = false;
    let activeStroke = null;

    const getCoords = (e) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * canvas.width,
        y: ((e.clientY - rect.top) / rect.height) * canvas.height,
      };
    };

    canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      drawing = true;
      activeStroke = { tool: ui.wbTool, color: ui.wbColor, size: ui.wbSize, points: [getCoords(e)] };
      ui.wbStrokes.push(activeStroke);
      redrawWhiteboard(canvas);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!drawing || !activeStroke) return;
      activeStroke.points.push(getCoords(e));
      redrawWhiteboard(canvas);
    });
    const endStroke = () => {
      drawing = false;
      activeStroke = null;
    };
    canvas.addEventListener('pointerup', endStroke);
    canvas.addEventListener('pointercancel', endStroke);
  }

  container.querySelectorAll('[data-wbtool]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.wbTool = btn.dataset.wbtool;
      rerender(false);
    });
  });
  container.querySelectorAll('[data-wbcolor]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.wbColor = btn.dataset.wbcolor;
      if (ui.wbTool === 'eraser') ui.wbTool = 'pen';
      rerender(false);
    });
  });
  container.querySelector('#wbSizeSelect')?.addEventListener('change', (e) => {
    ui.wbSize = Number(e.target.value) || 4;
  });
  container.querySelector('#wbTemplateSelect')?.addEventListener('change', (e) => {
    ui.wbTemplate = e.target.value;
    const c = container.querySelector('#teacherWhiteboardCanvas');
    if (c) redrawWhiteboard(c);
  });
  container.querySelector('#wbUndoBtn')?.addEventListener('click', () => {
    if (ui.wbStrokes.length) ui.wbStrokes.pop();
    else if (ui.wbStamps.length) ui.wbStamps.pop();
    const c = container.querySelector('#teacherWhiteboardCanvas');
    if (c) redrawWhiteboard(c);
  });
  container.querySelector('#wbClearBtn')?.addEventListener('click', () => {
    ui.wbStrokes = [];
    ui.wbStamps = [];
    const c = container.querySelector('#teacherWhiteboardCanvas');
    if (c) redrawWhiteboard(c);
  });
  container.querySelector('#wbStampForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = container.querySelector('#wbStampInput');
    const txt = inp?.value.trim();
    if (!txt) return;
    const y = 64 + (ui.wbStamps.length % 7) * 52;
    ui.wbStamps.push({ text: txt, color: ui.wbColor, x: 48, y });
    inp.value = '';
    const c = container.querySelector('#teacherWhiteboardCanvas');
    if (c) redrawWhiteboard(c);
    playSfx('click', state.settings.sound);
  });
}

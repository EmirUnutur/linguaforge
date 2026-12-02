/**
 * Öğretmen Alanı — İlkokul & Ortaokul (3–8. Sınıf · A1 → B1) Birebir Ders Stüdyosu (v2)
 * Özellikler:
 *   - Çoklu Öğrenci Profilleri (her öğrencinin kendi sınıfı, yıldızı, tekrar listesi, özel kartları ve geçmişi)
 *   - 7 Canlı Ders Aracı:
 *       1) 📋 Ders Planı & Tahta (45 dk akış, kazanımlar, görsel gramer tahtası + 🖨️ PDF Çalışma Kağıdı)
 *       2) 🃏 Canlı Kartlar & ⚡ Eşleştirme Oyunu (Wordwall tarzı 6 çift + ＋ Derse Özel Kart Ekle)
 *       3) 🧩 Cümle Tahtası (tıklanabilir kelime blokları + adım adım ipucu)
 *       4) 🎲 Kutu Oyunu (Baamboozle) & Sıralı Alıştırma
 *       5) 💬 Konuşma & Çark (1-on-1 rol yapma + konuşma çarkı)
 *       6) 🖍️ Beyaz Tahta (Dokunmatik/Fare HTML5 Canvas + ESL şablonları + metin damgalama)
 *       7) 📝 Ders Raporu & Ödev (WhatsApp/veli raporu + 🖨️ PDF + öğrenci bazlı ders geçmişi)
 * Not: Seslendirme (TTS) içermez.
 */
import { TEACHER_BANDS, getTeacherBand } from '../data/teacherCurriculum.js';
import {
  loadTeacherStore,
  saveTeacherStore,
  getActiveStudent,
  addStudentProfile,
  deleteStudentProfile,
  resetStudentLesson,
} from '../engine/teacherStorage.js';
import { openPrintableWorksheet } from '../engine/worksheetPrint.js';
import { evaluateTranslation } from '../engine/evaluator.js';
import { playSfx } from '../engine/audio.js';
import { esc, shuffle } from '../engine/ui.js';

const store = loadTeacherStore();

const ui = {
  tab: 'plan', // 'plan' | 'cards' | 'builder' | 'quiz' | 'speaking' | 'board' | 'report'
  activePlanUnitId: null,
  showAddStudentForm: false,
  // Live timer (seconds)
  timerPresetMin: 40,
  timerSecondsLeft: 40 * 60,
  timerRunning: false,
  timerIntervalId: null,
  // Flashcards & Wordwall Match state
  cardSubMode: 'flip', // 'flip' | 'match' | 'add'
  cardDeck: [],
  cardIdx: 0,
  cardFlipped: false,
  cardRetryOnly: false,
  matchTiles: [],
  matchSelected: null,
  matchWrong: [],
  matchSolved: new Set(),
  matchDone: false,
  // Sentence builder state
  builderDeck: [],
  builderIdx: 0,
  builderPool: [],
  builderPlaced: [],
  builderEval: null,
  // Quiz & Mystery Box state
  quizSubMode: 'boxes', // 'boxes' | 'list'
  boxRewards: {},
  activeBoxId: null,
  quizIdx: 0,
  quizPicked: null,
  quizShowRule: false,
  // Speaking spinner state
  spinnerText: '',
  spinnerSpinning: false,
  // Whiteboard state
  wbColor: '#161B26',
  wbSize: 4,
  wbTool: 'pen', // 'pen' | 'highlighter' | 'eraser'
  wbTemplate: 'blank', // 'blank' | 'timeline' | 'compare' | 'prepositions'
  wbStrokes: [], // { tool, color, size, points: [{x,y}] }
  wbStamps: [], // { text, color, x, y }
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

function setupBuilderCard(card) {
  ui.builderEval = null;
  if (!card) {
    ui.builderPool = [];
    ui.builderPlaced = [];
    return;
  }
  const tokens = card.en.trim().split(/\s+/);
  ui.builderPool = shuffle(tokens.map((text, i) => ({ id: `${card.id}-${i}`, text })));
  ui.builderPlaced = [];
}

function initTeacherMatch(pool) {
  const sample = shuffle(pool).slice(0, Math.min(6, pool.length));
  const tiles = [];
  sample.forEach((c) => {
    tiles.push({ uid: `en-${c.id}`, pairId: c.id, side: 'en', text: c.en, emoji: c.emoji });
    tiles.push({ uid: `tr-${c.id}`, pairId: c.id, side: 'tr', text: c.tr, emoji: '' });
  });
  ui.matchTiles = shuffle(tiles);
  ui.matchSelected = null;
  ui.matchWrong = [];
  ui.matchSolved = new Set();
  ui.matchDone = false;
}

function ensureBoxRewards(band) {
  band.exercises.forEach((ex, i) => {
    if (!ui.boxRewards[ex.id]) {
      ui.boxRewards[ex.id] = i % 5 === 4 ? 3 : i % 2 === 1 ? 2 : 1;
    }
  });
}

function rebuildDecks(band, student) {
  const allCards = filterByUnit(getAllCardsForBand(band, student), student);
  let cards = allCards;
  if (ui.cardRetryOnly) {
    cards = cards.filter((c) => student.retryCardIds.includes(c.id));
  }
  ui.cardDeck = cards;
  ui.cardIdx = 0;
  ui.cardFlipped = false;
  initTeacherMatch(allCards);

  ui.builderDeck = filterByUnit(band.builders, student);
  ui.builderIdx = 0;
  setupBuilderCard(ui.builderDeck[0]);

  ensureBoxRewards(band);
  ui.activeBoxId = null;
  ui.quizIdx = 0;
  ui.quizPicked = null;
  ui.quizShowRule = false;

  if (!band.units.some((u) => u.id === ui.activePlanUnitId)) {
    ui.activePlanUnitId = student.unitId !== 'ALL' ? student.unitId : band.units[0]?.id || null;
  }
}

export function setTeacherBand(bandId) {
  if (TEACHER_BANDS.some((b) => b.id === bandId)) {
    const student = getActiveStudent(store);
    student.bandId = bandId;
    student.unitId = 'ALL';
    saveTeacherStore(store);
    ui.activePlanUnitId = null;
    ui.spinnerText = '';
    rebuildDecks(getTeacherBand(bandId), student);
  }
}

export function cleanupTeacherView() {
  stopTimer();
}

export function renderTeacherView(container, ctx, { rebuild = true } = {}) {
  const student = getActiveStudent(store);
  const band = getTeacherBand(student.bandId);

  if (rebuild || (!ui.cardDeck.length && !ui.cardRetryOnly)) {
    rebuildDecks(band, student);
  }

  const allCards = getAllCardsForBand(band, student);
  const retryCount = allCards.filter((c) => student.retryCardIds.includes(c.id)).length;

  container.innerHTML = `
    <!-- Live 1-on-1 Classroom Control Bar -->
    <section class="teacher-bar mb-16">
      <div class="teacher-bar-top">
        <div class="grade-band-pills" role="group" aria-label="Sınıf seviyesi">
          ${TEACHER_BANDS.map(
            (b) => `
            <button type="button" class="grade-pill ${b.id === band.id ? 'active' : ''}" data-band="${esc(b.id)}">
              <span>${esc(b.shortLabel)}</span>
              <span class="level-badge ${b.colorClass}">${esc(b.cefr)}</span>
            </button>
          `
          ).join('')}
        </div>

        <div class="teacher-bar-actions">
          <button
            type="button"
            class="pill-btn ${store.studentMode ? 'btn-soft' : ''}"
            id="toggleStudentModeBtn"
            title="Ekran paylaşırken öğretmen notlarını ve ipuçlarını gizle"
          >
            ${store.studentMode ? '🙈 Öğrenci Ekranı' : '👁 Öğretmen Görünümü'}
          </button>
          <button type="button" class="ghost-btn btn-sm" id="backToPersonalBtn">← B1–C1 Panel</button>
        </div>
      </div>

      <div class="teacher-bar-bottom">
        <!-- Multi-Student Profile Switcher & Unit Filter -->
        <div class="teacher-control-group">
          <select class="select-input" id="studentProfileSelect" aria-label="Aktif öğrenci profili" style="min-width:170px;font-weight:700;">
            ${store.students
              .map((s) => {
                const sb = getTeacherBand(s.bandId);
                return `<option value="${esc(s.id)}" ${s.id === student.id ? 'selected' : ''}>👤 ${esc(s.name)} (${esc(sb.shortLabel)})</option>`;
              })
              .join('')}
          </select>
          <button type="button" class="pill-btn" id="toggleAddStudentBtn" title="Yeni öğrenci profili ekle">＋ Öğrenci</button>

          <select class="select-input" id="teacherUnitSelect" aria-label="Ünite filtresi">
            <option value="ALL" ${student.unitId === 'ALL' ? 'selected' : ''}>Tüm Üniteler (${band.units.length})</option>
            ${band.units
              .map(
                (u) =>
                  `<option value="${esc(u.id)}" ${student.unitId === u.id ? 'selected' : ''}>Ünite ${u.number}: ${esc(u.trTitle)}</option>`
              )
              .join('')}
          </select>
        </div>

        <div class="teacher-control-group">
          <div class="star-counter-box">
            <span class="star-count" id="teacherStarDisplay">⭐ ${student.stars}</span>
            <button type="button" class="btn btn-soft btn-sm" data-add-star="1">+1 ⭐</button>
            <button type="button" class="btn btn-primary btn-sm" data-add-star="3">+3 🌟</button>
          </div>

          <div class="timer-box">
            <span class="timer-readout" id="teacherTimerReadout">⏱ ${formatTimer(ui.timerSecondsLeft)}</span>
            <button type="button" class="icon-btn" id="timerToggleBtn" title="Başlat / Duraklat">${ui.timerRunning ? '⏸' : '▶'}</button>
            <button type="button" class="icon-btn" id="timerResetBtn" title="Sıfırla (40 / 50 dk)">↺</button>
          </div>
        </div>
      </div>

      ${
        ui.showAddStudentForm
          ? `
        <form id="addStudentForm" class="teacher-add-student-row">
          <input type="text" class="text-input" name="name" placeholder="Yeni öğrenci adı (ör. Mert, Ece...)" required style="flex:1 1 170px;" />
          <select class="select-input" name="bandId">
            ${TEACHER_BANDS.map((b) => `<option value="${esc(b.id)}" ${b.id === band.id ? 'selected' : ''}>${esc(b.title)}</option>`).join('')}
          </select>
          <button type="submit" class="btn btn-primary btn-sm">✓ Profil Oluştur</button>
          ${
            store.students.length > 1
              ? `<button type="button" class="btn btn-danger-soft btn-sm" id="deleteActiveStudentBtn">🗑 ${esc(student.name)} Sil</button>`
              : ''
          }
        </form>
      `
          : ''
      }
    </section>

    <!-- 7 Classroom Tool Tabs -->
    <div class="mode-toolbar">
      <div class="mode-tabs" role="tablist">
        <button class="mode-tab ${ui.tab === 'plan' ? 'active' : ''}" data-ttab="plan">📋 Ders Planı</button>
        <button class="mode-tab ${ui.tab === 'cards' ? 'active' : ''}" data-ttab="cards">🃏 Kart & Eşleştir ${retryCount ? `(${retryCount})` : ''}</button>
        <button class="mode-tab ${ui.tab === 'builder' ? 'active' : ''}" data-ttab="builder">🧩 Cümle Tahtası</button>
        <button class="mode-tab ${ui.tab === 'quiz' ? 'active' : ''}" data-ttab="quiz">🎲 Kutu Oyunu</button>
        <button class="mode-tab ${ui.tab === 'speaking' ? 'active' : ''}" data-ttab="speaking">💬 Konuşma & Çark</button>
        <button class="mode-tab ${ui.tab === 'board' ? 'active' : ''}" data-ttab="board">🖍️ Beyaz Tahta</button>
        <button class="mode-tab ${ui.tab === 'report' ? 'active' : ''}" data-ttab="report">📝 Rapor & PDF</button>
      </div>
    </div>

    <div id="teacherTabBody">
      ${renderActiveTab(band, student)}
    </div>
  `;

  bindTeacherChrome(container, ctx, band, student);
  bindActiveTabEvents(container, ctx, band, student);
}

function renderActiveTab(band, student) {
  if (ui.tab === 'plan') return renderPlanTab(band, student);
  if (ui.tab === 'cards') return renderCardsTab(band, student);
  if (ui.tab === 'builder') return renderBuilderTab(band, student);
  if (ui.tab === 'quiz') return renderQuizTab(band, student);
  if (ui.tab === 'speaking') return renderSpeakingTab(band, student);
  if (ui.tab === 'board') return renderWhiteboardTab(band, student);
  return renderReportTab(band, student);
}

/* ==================== TAB 1: LESSON PLAN & GRAMMAR BOARD ==================== */
function renderPlanTab(band, student) {
  const activeUnit = band.units.find((u) => u.id === ui.activePlanUnitId) || band.units[0];
  const unitCards = getAllCardsForBand(band, student).filter((c) => c.unitId === activeUnit.id);

  return `
    <div class="reader-layout">
      <div class="article-list">
        ${band.units
          .map(
            (u) => `
          <button type="button" class="article-nav-card ${u.id === activeUnit.id ? 'active' : ''}" data-plan-unit="${esc(u.id)}">
            <div class="flex-between" style="margin-bottom:6px;">
              <span class="tag-chip accent">Ünite ${u.number}</span>
              <span style="font-size:1.25rem;">${u.emoji}</span>
            </div>
            <div style="font-weight:800;font-size:0.94rem;line-height:1.3;">${esc(u.title)}</div>
            <div class="small muted" style="margin-top:3px;">${esc(u.trTitle)}</div>
          </button>
        `
          )
          .join('')}
      </div>

      <div style="display:flex;flex-direction:column;gap:16px;">
        <section class="panel">
          <div class="panel-header">
            <div>
              <div class="flex-row" style="margin-bottom:6px;">
                <span class="level-badge ${band.colorClass}">${esc(band.shortLabel)} · ${esc(band.cefr)}</span>
                <span class="tag-chip">Ünite ${activeUnit.number}</span>
              </div>
              <h2 style="font-family:var(--font-serif);font-size:1.55rem;margin:0;">${activeUnit.emoji} ${esc(activeUnit.title)} — ${esc(activeUnit.trTitle)}</h2>
            </div>
            <div class="flex-row">
              <button type="button" class="btn btn-primary btn-sm" data-launch-unit="${esc(activeUnit.id)}" data-target-tab="cards">🃏 Kartlar</button>
              <button type="button" class="btn btn-soft btn-sm" data-launch-unit="${esc(activeUnit.id)}" data-target-tab="quiz">🎲 Kutu</button>
              <button type="button" class="btn btn-secondary btn-sm" id="printUnitWorksheetBtn">🖨️ Çalışma Kağıdı</button>
            </div>
          </div>

          ${
            !store.studentMode
              ? `
            <div class="hint-box" style="margin-top:0;margin-bottom:16px;">
              <strong>👩‍🏫 Isınma Aktivitesi (İlk 5 dk):</strong> ${esc(activeUnit.warmup)}
            </div>
          `
              : ''
          }

          <div class="grammar-board">
            <div class="grammar-board-title">🖍️ ${esc(activeUnit.grammarBoard.title)}</div>
            <div class="grammar-formula-list">
              ${activeUnit.grammarBoard.formulas
                .map(
                  (f) => `
                <div class="grammar-formula-row">
                  <div class="formula-pill">${esc(f.pattern)}</div>
                  <div class="formula-ex">${esc(f.example)}</div>
                </div>
              `
                )
                .join('')}
            </div>
            ${
              !store.studentMode
                ? `<div class="small" style="margin-top:10px;opacity:0.92;"><strong>💡 Öğretmen İpucu:</strong> ${esc(activeUnit.grammarBoard.tip)}</div>`
                : ''
            }
          </div>

          <div class="grid-2 mt-18">
            <div style="background:var(--bg);border:1px solid var(--border);border-radius:var(--radius-md);padding:14px 16px;">
              <div style="font-weight:800;font-size:0.86rem;margin-bottom:8px;">🎯 Ünite Kazanımları</div>
              <ul style="margin:0;padding-left:18px;font-size:0.85rem;color:var(--ink-secondary);line-height:1.6;">
                ${activeUnit.objectives.map((o) => `<li>${esc(o)}</li>`).join('')}
              </ul>
            </div>

            ${
              !store.studentMode
                ? `
              <div style="background:var(--bg);border:1px solid var(--border);border-radius:var(--radius-md);padding:14px 16px;">
                <div style="font-weight:800;font-size:0.86rem;margin-bottom:8px;">⏱ 45 Dakikalık Birebir Ders Akışı</div>
                <ol style="margin:0;padding-left:18px;font-size:0.83rem;color:var(--ink-secondary);line-height:1.6;">
                  ${activeUnit.lessonFlow.map((step) => `<li>${esc(step)}</li>`).join('')}
                </ol>
              </div>
            `
                : `
              <div style="background:var(--bg);border:1px solid var(--border);border-radius:var(--radius-md);padding:14px 16px;display:flex;align-items:center;justify-content:center;text-align:center;">
                <div>
                  <div style="font-size:1.8rem;">🎯</div>
                  <div style="font-weight:700;margin-top:4px;">Öğrenci Ekranı Modu Açık</div>
                  <div class="small muted">Tahta özeti ve kelimeler derse hazır!</div>
                </div>
              </div>
            `
            }
          </div>
        </section>

        <section class="panel">
          <div class="panel-header">
            <h3 class="panel-title">📚 Ünite Hedef Kelimeleri (${unitCards.length} Kelime)</h3>
            <button type="button" class="btn btn-secondary btn-sm" data-launch-unit="${esc(activeUnit.id)}" data-target-tab="builder">🧩 Cümle Tahtası →</button>
          </div>
          <div class="vocab-list-grid">
            ${unitCards
              .map(
                (c) => `
              <div class="vocab-row-card" style="padding:12px 14px;">
                <div class="flex-between">
                  <div class="flex-row">
                    <span style="font-size:1.3rem;">${c.emoji}</span>
                    <strong style="font-family:var(--font-serif);font-size:1.12rem;">${esc(c.en)}</strong>
                  </div>
                  <span style="font-weight:700;color:var(--primary);font-size:0.88rem;">${esc(c.tr)}</span>
                </div>
                <div class="small muted">${esc(c.example)}</div>
              </div>
            `
              )
              .join('')}
          </div>
        </section>
      </div>
    </div>
  `;
}

/* ==================== TAB 2: LIVE CARDS + WORDWALL MATCH + CUSTOM CARDS ==================== */
function renderCardsTab(band, student) {
  const unitCardsAll = filterByUnit(getAllCardsForBand(band, student), student);
  const retryCount = unitCardsAll.filter((c) => student.retryCardIds.includes(c.id)).length;

  const subToolbar = `
    <div class="flex-between mb-16">
      <div class="flex-row">
        <button type="button" class="pill-btn ${ui.cardSubMode === 'flip' ? 'btn-soft' : ''}" data-csub="flip">🃏 3D Kartlar</button>
        <button type="button" class="pill-btn ${ui.cardSubMode === 'match' ? 'btn-soft' : ''}" data-csub="match">⚡ Eşleştirme Oyunu</button>
        <button type="button" class="pill-btn ${ui.cardSubMode === 'add' ? 'btn-soft' : ''}" data-csub="add">＋ Özel Kart Ekle (${student.customCards.length})</button>
      </div>
      ${
        ui.cardSubMode === 'flip'
          ? `
        <div class="flex-row">
          <button type="button" class="pill-btn ${ui.cardRetryOnly ? 'btn-soft' : ''}" id="tCardRetryOnlyBtn">🔁 Tekrar (${retryCount})</button>
          <button type="button" class="btn btn-secondary btn-sm" id="tShuffleCardsBtn">🔀 Karıştır</button>
          <button type="button" class="btn btn-secondary btn-sm" id="tNextCardBtn">Atla →</button>
        </div>
      `
          : ''
      }
    </div>
  `;

  if (ui.cardSubMode === 'match') {
    return `
      <div class="study-stage">
        ${subToolbar}
        <div class="panel">
          <div class="panel-header">
            <div>
              <h3 class="panel-title">⚡ Canlı Eşleştirme Oyunu (Wordwall Tarzı)</h3>
              <span class="small muted">${esc(student.name)} için 6 İngilizce kelimeyi Türkçe anlamlarıyla eşleştir!</span>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" id="tRestartMatchBtn">↻ Yeni 6 Çift</button>
          </div>
          ${
            ui.matchDone
              ? `
            <div style="text-align:center;padding:34px 16px;">
              <div style="font-size:2.6rem;">🏆</div>
              <h3 style="margin:8px 0 4px;">Tebrikler ${esc(student.name)}! (+3 🌟)</h3>
              <p class="muted small">Tüm 6 kelime çiftini hatasız eşleştirdin!</p>
              <button type="button" class="btn btn-primary mt-12" id="tPlayMatchAgainBtn">⚡ Yeni Tur Başlat</button>
            </div>
          `
              : `
            <div class="match-grid">
              ${ui.matchTiles
                .map((t, i) => {
                  const isMatched = ui.matchSolved.has(t.pairId);
                  const isSel = ui.matchSelected === i;
                  const isWrong = ui.matchWrong.includes(i);
                  return `
                    <button type="button" class="match-tile ${isMatched ? 'matched' : ''} ${isSel ? 'selected' : ''} ${isWrong ? 'wrong' : ''}" data-tmtile="${i}">
                      ${t.emoji ? `<span style="font-size:1.4rem;">${t.emoji}</span>` : ''}
                      <span>${esc(t.text)}</span>
                    </button>
                  `;
                })
                .join('')}
            </div>
          `
          }
        </div>
      </div>
    `;
  }

  if (ui.cardSubMode === 'add') {
    return `
      <div class="study-stage">
        ${subToolbar}
        <div class="panel mb-16">
          <div class="panel-header">
            <h3 class="panel-title">＋ ${esc(student.name)} İçin Derse Özel Kelime Kartı Ekle</h3>
            <span class="tag-chip accent">Kartlar & Eşleştirme Oyununa Anında Eklenir</span>
          </div>
          <form id="teacherAddCardForm" style="display:flex;flex-direction:column;gap:12px;">
            <div class="flex-row">
              <input class="text-input" name="emoji" value="⭐" style="width:70px;text-align:center;" aria-label="Emoji" />
              <input class="text-input" name="en" placeholder="İngilizce kelime / kalıp (ör. library)" required style="flex:1 1 160px;" />
              <input class="text-input" name="tr" placeholder="Türkçe anlamı (ör. kütüphane)" required style="flex:1 1 160px;" />
            </div>
            <input class="text-input" name="example" placeholder="Örnek İngilizce cümle (opsiyonel)" />
            <input class="text-input" name="note" placeholder="Öğretmen notu (opsiyonel)" />
            <button type="submit" class="btn btn-primary">＋ Özel Kartı Öğrenci Destesine Ekle</button>
          </form>
        </div>

        <div class="panel">
          <h4 style="margin:0 0 12px;">Bu Öğrenciye Özel Eklenen Kartlar (${student.customCards.length})</h4>
          ${
            student.customCards.length === 0
              ? `<div class="small muted">Henüz özel kart eklenmedi. Okul kitabından veya derste geçen kelimelerden ekleyebilirsin.</div>`
              : `
            <div class="vocab-list-grid">
              ${student.customCards
                .map(
                  (c) => `
                <div class="vocab-row-card">
                  <div class="flex-between">
                    <strong>${c.emoji} ${esc(c.en)} — ${esc(c.tr)}</strong>
                    <button type="button" class="btn btn-danger-soft btn-sm" data-del-tcard="${esc(c.id)}">Sil</button>
                  </div>
                  ${c.example ? `<div class="small muted">${esc(c.example)}</div>` : ''}
                </div>
              `
                )
                .join('')}
            </div>
          `
          }
        </div>
      </div>
    `;
  }

  // 3D Flashcards sub-mode
  const total = ui.cardDeck.length;
  const card = ui.cardDeck[ui.cardIdx];

  if (!card) {
    return `
      <div class="study-stage">
        ${subToolbar}
        <div class="panel" style="text-align:center;padding:42px 20px;">
          <div style="font-size:2.4rem;">🌟</div>
          <h3 style="margin:8px 0 6px;">${ui.cardRetryOnly ? 'Tekrar listesi tertemiz!' : 'Bu filtrede kart bulunamadı.'}</h3>
          <button type="button" class="btn btn-primary mt-12" id="tShowAllCardsFallback">Tüm Kartları Göster</button>
        </div>
      </div>
    `;
  }

  const pct = Math.round(((ui.cardIdx + 1) / total) * 100);
  const unitObj = band.units.find((u) => u.id === card.unitId);
  const isKnown = student.knownCardIds.includes(card.id);
  const isRetry = student.retryCardIds.includes(card.id);

  return `
    <div class="study-stage">
      ${subToolbar}

      <div class="session-bar">
        <span class="small muted" style="font-weight:700;">Kart ${ui.cardIdx + 1} / ${total}</span>
        <div class="session-progress-track"><div class="session-progress-fill" style="width:${pct}%"></div></div>
        ${isKnown ? '<span class="tag-chip" style="color:var(--success);border-color:var(--success);">✓ Bilindi</span>' : isRetry ? '<span class="tag-chip" style="color:var(--warning);border-color:var(--warning);">🔁 Tekrar</span>' : ''}
      </div>

      <div class="flip-scene">
        <div class="flip-card ${ui.cardFlipped ? 'is-flipped' : ''}" id="tFlipCard">
          <div class="flip-face front">
            <div class="card-meta-row">
              <div class="card-meta-left">
                <span class="level-badge ${band.colorClass}">${esc(band.shortLabel)} · ${esc(band.cefr)}</span>
                ${unitObj ? `<span class="tag-chip">${unitObj.emoji} ${esc(unitObj.trTitle)}</span>` : '<span class="tag-chip accent">⭐ Özel Kart</span>'}
              </div>
              <span class="small muted">Ön Yüz</span>
            </div>

            <div class="card-center-body">
              <div class="teacher-card-emoji">${card.emoji}</div>
              <div class="card-direction-label">🇹🇷 BUNUN İNGİLİZCESİ NEDİR?</div>
              <p class="card-main-text" style="font-size:1.85rem;">${esc(card.tr)}</p>
            </div>

            <div class="card-footer-hint">
              <span>Cevabı açmak için karta tıkla</span>
              <span>Cümle içinde de kullandır!</span>
            </div>
          </div>

          <div class="flip-face back">
            <div class="card-meta-row">
              <div class="card-meta-left">
                <span class="level-badge ${band.colorClass}">${esc(band.shortLabel)}</span>
                ${unitObj ? `<span class="tag-chip">${unitObj.emoji} ${esc(unitObj.title)}</span>` : ''}
              </div>
              <span class="small muted">Arka Yüz</span>
            </div>

            <div class="card-center-body" style="padding:12px 0;">
              <div style="font-size:2.4rem;margin-bottom:6px;">${card.emoji}</div>
              <h2 class="card-main-word">${esc(card.en)}</h2>
              <div style="font-weight:700;color:var(--primary);margin-bottom:12px;">${esc(card.tr)}</div>

              <div class="grammar-insight" style="text-align:left;">
                <strong class="small muted">ÖRNEK CÜMLE</strong>
                <div style="font-family:var(--font-serif);font-size:1.22rem;font-weight:600;margin-top:4px;">“${esc(card.example || card.en)}”</div>
                ${
                  !store.studentMode && card.note
                    ? `<div class="hint-box" style="margin-top:10px;"><strong>👩‍🏫 Öğretmen Notu:</strong> ${esc(card.note)}</div>`
                    : ''
                }
              </div>
            </div>

            <div class="card-footer-hint">
              <span>Öğrenci doğru bildiyse aşağıdan yıldız ver!</span>
            </div>
          </div>
        </div>
      </div>

      <div class="teacher-card-actions">
        <button type="button" class="btn btn-secondary" id="tFlipCardBtn">↻ Kartı Çevir</button>
        <button type="button" class="btn btn-danger-soft" id="tMarkRetryBtn">🔁 Tekrar Sorulacak</button>
        <button type="button" class="btn btn-success" id="tMarkKnownBtn">✅ Bildi (+1 ⭐)</button>
      </div>
    </div>
  `;
}

/* ==================== TAB 3: SENTENCE BUILDER BOARD ==================== */
function renderBuilderTab(band, student) {
  const total = ui.builderDeck.length;
  const card = ui.builderDeck[ui.builderIdx];
  if (!card) return `<div class="panel">Bu ünite için cümle tahtası kartı bulunamadı.</div>`;

  const pct = Math.round(((ui.builderIdx + 1) / total) * 100);
  const unitObj = band.units.find((u) => u.id === card.unitId);

  return `
    <div class="study-stage">
      <div class="session-bar">
        <span class="small muted" style="font-weight:700;">Cümle Tahtası ${ui.builderIdx + 1} / ${total}</span>
        <div class="session-progress-track"><div class="session-progress-fill" style="width:${pct}%"></div></div>
        <button type="button" class="btn btn-secondary btn-sm" id="tNextBuilderSkip">Sonraki →</button>
      </div>

      <div class="translation-card">
        <div class="card-meta-row">
          <div class="card-meta-left">
            <span class="level-badge ${band.colorClass}">${esc(band.shortLabel)} · ${esc(band.cefr)}</span>
            ${unitObj ? `<span class="tag-chip">${unitObj.emoji} ${esc(unitObj.trTitle)}</span>` : ''}
          </div>
          <span class="small muted">Kelimelere dokunarak doğru sıraya diz</span>
        </div>

        <div class="prompt-sentence-box">
          <div class="card-direction-label">🇹🇷 BU CÜMLEYİ İNGİLİZCE KUR</div>
          <p class="prompt-sentence">${esc(card.tr)}</p>
        </div>

        <div class="small muted" style="font-weight:700;margin-bottom:6px;">Cümle Tahtası:</div>
        <div class="tile-dropzone">
          ${
            ui.builderPlaced.length
              ? ui.builderPlaced
                  .map((t, i) => `<button type="button" class="word-tile placed" data-tb-remove="${i}">${esc(t.text)}</button>`)
                  .join('')
              : '<span class="muted small">Aşağıdaki kelime kartlarına sırayla tıkla...</span>'
          }
        </div>

        <div class="tile-bank">
          ${ui.builderPool
            .map((t, i) => `<button type="button" class="word-tile" data-tb-pick="${i}">${esc(t.text)}</button>`)
            .join('')}
        </div>

        <div class="flex-between mt-18">
          <div class="flex-row">
            <button type="button" class="btn btn-secondary btn-sm" id="tBuilderClearBtn">↺ Sıfırla</button>
            ${
              !ui.builderEval
                ? `<button type="button" class="btn btn-soft btn-sm" id="tBuilderAssistBtn">💡 Sonraki Kelimeyi Koy</button>`
                : ''
            }
          </div>
          ${
            !ui.builderEval
              ? `<button type="button" class="btn btn-primary" id="tBuilderCheckBtn" ${ui.builderPlaced.length === 0 ? 'disabled' : ''}>Kontrol Et (+2 ⭐)</button>`
              : `<button type="button" class="btn btn-primary" id="tBuilderNextBtn">Sonraki Cümle →</button>`
          }
        </div>

        ${
          ui.builderEval
            ? `
          <div class="diff-result-panel ${ui.builderEval.tier}">
            <div class="diff-header">
              <strong>${ui.builderEval.score >= 95 ? '🎉 Harika! Tam doğru dizilim (+2 ⭐)' : '💡 Doğru sıraya birlikte bakalım:'}</strong>
              <span class="diff-score-badge">%${ui.builderEval.score}</span>
            </div>
            <div style="font-family:var(--font-serif);font-size:1.25rem;font-weight:700;margin:8px 0;">${esc(card.en)}</div>
            <div class="grammar-insight"><strong>🖍️ Kural:</strong> ${esc(card.tip)}</div>
          </div>
        `
            : !store.studentMode
            ? `<div class="small muted mt-12"><strong>👩‍🏫 Öğretmen İpucu:</strong> ${esc(card.tip)}</div>`
            : ''
        }
      </div>
    </div>
  `;
}

/* ==================== TAB 4: MYSTERY BOX GAME & WORKSHEET ==================== */
function renderQuizTab(band, student) {
  const list = filterByUnit(band.exercises, student);
  const solvedCount = list.filter((x) => student.solvedExerciseIds.includes(x.id)).length;

  const headerBar = `
    <div class="flex-between mb-16">
      <div class="flex-row">
        <button type="button" class="pill-btn ${ui.quizSubMode === 'boxes' ? 'btn-soft' : ''}" data-qsub="boxes">🎲 Kutu Açma Oyunu</button>
        <button type="button" class="pill-btn ${ui.quizSubMode === 'list' ? 'btn-soft' : ''}" data-qsub="list">✏️ Sıralı Alıştırma</button>
      </div>
      <span class="tag-chip accent">Çözülen: ${solvedCount} / ${list.length}</span>
    </div>
  `;

  if (!list.length) return `${headerBar}<div class="panel">Bu filtrede soru bulunamadı.</div>`;

  if (ui.quizSubMode === 'boxes') {
    const activeEx = list.find((x) => x.id === ui.activeBoxId) || null;
    return `
      <div class="study-stage">
        ${headerBar}
        ${
          activeEx
            ? renderSingleExerciseCard(activeEx, band, {
                rewardStars: ui.boxRewards[activeEx.id] || 1,
                isBoxModal: true,
              })
            : `
          <div class="panel">
            <div class="panel-header">
              <div>
                <h3 class="panel-title">🎲 Gizemli Kutu Oyunu — Öğrenciye Bir Numara Seçtir!</h3>
                <span class="small muted">Her kutunun arkasında ${esc(band.shortLabel)} seviyesinde bir soru ve sürpriz ⭐ yıldız ödülü saklı.</span>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" id="resetBoxesBtn">↻ Kutuları Yenile</button>
            </div>

            <div class="mystery-box-grid">
              ${list
                .map((ex, i) => {
                  const solved = student.solvedExerciseIds.includes(ex.id);
                  const reward = ui.boxRewards[ex.id] || 1;
                  return `
                    <button type="button" class="mystery-box ${solved ? 'solved' : ''}" data-open-box="${esc(ex.id)}">
                      <span class="mystery-num">${solved ? '✓' : i + 1}</span>
                      <span class="mystery-sub">${solved ? `+${reward} ⭐` : 'Aç!'}</span>
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>
        `
        }
      </div>
    `;
  }

  const item = list[ui.quizIdx % list.length];
  return `
    <div class="study-stage">
      ${headerBar}
      <div class="session-bar">
        <span class="small muted" style="font-weight:700;">Soru ${(ui.quizIdx % list.length) + 1} / ${list.length}</span>
        <div class="session-progress-track"><div class="session-progress-fill" style="width:${Math.round((((ui.quizIdx % list.length) + 1) / list.length) * 100)}%"></div></div>
        <button type="button" class="btn btn-secondary btn-sm" id="tQuizNextBtn">Sonraki →</button>
      </div>
      ${renderSingleExerciseCard(item, band, { rewardStars: 1, isBoxModal: false })}
    </div>
  `;
}

function renderSingleExerciseCard(item, band, { rewardStars, isBoxModal }) {
  const unitObj = band.units.find((u) => u.id === item.unitId);
  const answered = ui.quizPicked !== null;
  const isCorrect = ui.quizPicked === item.answer;

  return `
    <div class="translation-card">
      <div class="card-meta-row">
        <div class="card-meta-left">
          <span class="level-badge ${band.colorClass}">${esc(band.shortLabel)}</span>
          ${unitObj ? `<span class="tag-chip">${unitObj.emoji} ${esc(unitObj.trTitle)}</span>` : ''}
          <span class="combo-pill">${rewardStars === 3 ? '🌟 ALTIN KUTU (+3 ⭐)' : rewardStars === 2 ? '✨ BONUS (+2 ⭐)' : '⭐ +1 Yıldız'}</span>
        </div>
        ${isBoxModal ? `<button type="button" class="btn btn-secondary btn-sm" id="backToBoxesBtn">← Kutulara Dön</button>` : ''}
      </div>

      <div class="prompt-sentence-box">
        <div class="card-direction-label">DOĞRU SEÇENEĞİ BUL</div>
        <p class="prompt-sentence">${esc(item.prompt)}</p>
      </div>

      <div class="choice-grid">
        ${item.options
          .map((opt, i) => {
            let cls = '';
            if (answered) {
              if (opt === item.answer) cls = 'correct';
              else if (opt === ui.quizPicked) cls = 'wrong';
            }
            return `
              <button type="button" class="choice-btn ${cls}" data-tq-opt="${esc(opt)}" ${answered ? 'disabled' : ''}>
                <span class="kbd">${String.fromCharCode(65 + i)}</span>
                <span>${esc(opt)}</span>
              </button>
            `;
          })
          .join('')}
      </div>

      ${
        answered
          ? `
        <div class="diff-result-panel ${isCorrect ? 'perfect' : 'miss'}">
          <div class="flex-between">
            <strong>${isCorrect ? `✅ Süper! +${rewardStars} ⭐ kazandın!` : `❌ Doğru cevap: “${esc(item.answer)}”`}</strong>
            ${
              isBoxModal
                ? `<button type="button" class="btn btn-primary btn-sm" id="backToBoxesDoneBtn">🎲 Yeni Kutu Seç</button>`
                : `<button type="button" class="btn btn-primary btn-sm" id="tQuizNextDoneBtn">Sonraki Soru →</button>`
            }
          </div>
          <div class="grammar-insight"><strong>🖍️ Açıklama:</strong> ${esc(item.rule)}</div>
        </div>
      `
          : `
        <div class="mt-12 flex-between">
          <button type="button" class="btn btn-secondary btn-sm" id="tToggleRuleHintBtn">
            ${ui.quizShowRule ? '🙈 İpucunu Gizle' : '💡 Kural İpucu Göster'}
          </button>
        </div>
        ${ui.quizShowRule ? `<div class="hint-box"><strong>İpucu:</strong> ${esc(item.rule)}</div>` : ''}
      `
      }
    </div>
  `;
}

/* ==================== TAB 5: SPEAKING & PROMPT SPINNER ==================== */
function renderSpeakingTab(band, student) {
  const roleplays = filterByUnit(band.roleplays, student);

  return `
    <section class="panel mb-16 spinner-panel">
      <div class="flex-between">
        <div>
          <h3 class="panel-title">🎡 Canlı Konuşma Çarkı (${esc(band.shortLabel)})</h3>
          <span class="small muted">Ders başında ısınmak veya ders sonunda enerjiyi yükseltmek için çevir!</span>
        </div>
        <button type="button" class="btn btn-primary" id="spinPromptBtn" ${ui.spinnerSpinning ? 'disabled' : ''}>
          🎡 Çarkı Çevir!
        </button>
      </div>

      <div class="spinner-stage ${ui.spinnerSpinning ? 'spinning' : ''}" id="spinnerStage">
        ${
          ui.spinnerText
            ? `<div class="spinner-prompt-text">${esc(ui.spinnerText)}</div>`
            : `<div class="muted small">“🎡 Çarkı Çevir!” butonuna basınca öğrenciye sorulacak eğlenceli bir konuşma görevi gelir.</div>`
        }
      </div>
    </section>

    <div class="panel-header">
      <h3 class="panel-title">💬 Birebir Rol Yapma & Diyalog Kartları (${roleplays.length} Senaryo)</h3>
      <span class="small muted">Öğretmen + Öğrenci karşılıklı canlandırma için hazır senaryolar</span>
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

              <div class="role-split">
                ${
                  !store.studentMode
                    ? `
                  <div class="role-box teacher-role">
                    <div class="role-label">👩‍🏫 Öğretmen Rolü</div>
                    <div class="small">${esc(rp.teacherRole)}</div>
                  </div>
                `
                    : ''
                }
                <div class="role-box student-role">
                  <div class="role-label">🎒 Öğrenci Rolü</div>
                  <div class="small">${esc(rp.studentRole)}</div>
                </div>
              </div>

              <div class="mt-12">
                <div class="small muted" style="font-weight:700;margin-bottom:6px;">💬 Öğrenci İçin Yardımcı Kalıplar:</div>
                <div class="flex-row" style="gap:6px;">
                  ${rp.starters.map((s) => `<span class="collocation-pill" style="background:var(--primary-soft);color:var(--primary);border-color:transparent;">${esc(s)}</span>`).join('')}
                </div>
              </div>

              <div class="mt-12" style="border-top:1px solid var(--border);padding-top:10px;">
                <div class="small muted" style="font-weight:700;margin-bottom:5px;">Devam Soruları:</div>
                <ul style="margin:0;padding-left:18px;font-size:0.83rem;color:var(--ink-secondary);line-height:1.55;">
                  ${rp.questions.map((q) => `<li>${esc(q)}</li>`).join('')}
                </ul>
              </div>

              <div style="margin-top:12px;text-align:right;">
                <button type="button" class="btn btn-soft btn-sm" data-add-star="2">🌟 Harika Konuştu (+2 ⭐)</button>
              </div>
            </article>
          `;
        })
        .join('')}
    </div>
  `;
}

/* ==================== TAB 6: INTERACTIVE CANVAS WHITEBOARD ==================== */
function renderWhiteboardTab(band, student) {
  const colors = [
    { hex: '#161B26', name: 'Siyah' },
    { hex: '#3730A3', name: 'İndigo' },
    { hex: '#0D9488', name: 'Zümrüt' },
    { hex: '#DC2626', name: 'Kırmızı' },
    { hex: '#D97706', name: 'Amber' },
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
            <option value="timeline" ${ui.wbTemplate === 'timeline' ? 'selected' : ''}>⏳ Zaman Çizelgesi (Past · Now · Future)</option>
            <option value="compare" ${ui.wbTemplate === 'compare' ? 'selected' : ''}>⚖️ 2 Sütun Karşılaştırma</option>
            <option value="prepositions" ${ui.wbTemplate === 'prepositions' ? 'selected' : ''}>📦 Yer Edatları Kutusu (in/on/under)</option>
          </select>
          <button type="button" class="btn btn-secondary btn-sm" id="wbUndoBtn">↶ Geri Al</button>
          <button type="button" class="btn btn-danger-soft btn-sm" id="wbClearBtn">🗑 Temizle</button>
        </div>
      </div>

      <form id="wbStampForm" class="flex-row mb-16" style="margin-top:10px;">
        <input type="text" class="text-input" id="wbStampInput" placeholder="Tahtaya net metin veya cümle yazıp ekle (ör. She plays football.)" style="flex:1 1 220px;" />
        <button type="submit" class="btn btn-soft btn-sm">＋ Tahtaya Yaz</button>
      </form>

      <div class="wb-canvas-wrap">
        <canvas id="teacherWhiteboardCanvas" width="960" height="460"></canvas>
      </div>
      <div class="small muted mt-12">
        💡 Fare, dokunmatik ekran veya tablet kalemiyle doğrudan çizim yapabilir; yukarıdan <strong>Zaman Çizelgesi</strong> veya <strong>Yer Edatları</strong> şablonlarını anında açabilirsin.
      </div>
    </section>
  `;
}

function redrawWhiteboard(canvas) {
  const ctx2d = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  // Clean off-white paper canvas
  ctx2d.clearRect(0, 0, w, h);
  ctx2d.fillStyle = '#FFFDF9';
  ctx2d.fillRect(0, 0, w, h);

  // Subtle dot grid
  ctx2d.fillStyle = '#E5E0D5';
  for (let gx = 24; gx < w; gx += 28) {
    for (let gy = 24; gy < h; gy += 28) {
      ctx2d.fillRect(gx, gy, 1.5, 1.5);
    }
  }

  // ESL Templates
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
    // Arrowhead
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
      ctx2d.fillStyle = '#3730A3';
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
    ctx2d.fillText('❌ YANLIŞ / DON\'T', w * 0.75, 64);
  } else if (ui.wbTemplate === 'prepositions') {
    const bx = w / 2 - 90;
    const by = h / 2 - 60;
    ctx2d.fillStyle = 'rgba(79, 70, 229, 0.08)';
    ctx2d.fillRect(bx, by, 180, 120);
    ctx2d.strokeStyle = '#4F46E5';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(bx, by, 180, 120);
    ctx2d.fillStyle = '#3730A3';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ON (üstünde)', w / 2, by - 18);
    ctx2d.fillText('IN (içinde)', w / 2, by + 66);
    ctx2d.fillText('UNDER (altında)', w / 2, by + 150);
    ctx2d.fillText('NEXT TO (yanında)', bx + 275, by + 66);
  }
  ctx2d.restore();

  // Text Stamps
  ui.wbStamps.forEach((st) => {
    ctx2d.save();
    ctx2d.font = '700 22px "Plus Jakarta Sans", sans-serif';
    ctx2d.fillStyle = st.color;
    ctx2d.fillText(st.text, st.x, st.y);
    ctx2d.restore();
  });

  // Freehand Strokes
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

/* ==================== TAB 7: SESSION REPORT, PDF & HOMEWORK ==================== */
function renderReportTab(band, student) {
  const allCards = getAllCardsForBand(band, student);
  const knownCards = allCards.filter((c) => student.knownCardIds.includes(c.id));
  const retryCards = allCards.filter((c) => student.retryCardIds.includes(c.id));
  const solvedEx = band.exercises.filter((e) => student.solvedExerciseIds.includes(e.id));
  const solvedBuilders = band.builders.filter((b) => student.solvedBuilderIds.includes(b.id));

  const quickHomework = [
    'Tekrar listesindeki kelimeleri 1\'er İngilizce cümle içinde kullan.',
    'Bugünkü ünitenin 5 kelimesini deftere yazıp anlamlarını kapatarak tekrar et.',
    'Derste yaptığımız rol yapma diyaloğunu 4 satır yazılı olarak tamamla.',
    'Bugünkü gramer tahtası kalıbıyla kendi hayatından 3 cümle kur.'
  ];

  return `
    <div class="grid-2 mb-16">
      <section class="panel">
        <div class="panel-header">
          <h3 class="panel-title">📊 ${esc(student.name)} — Bugünkü Ders Özeti</h3>
          <span class="level-badge ${band.colorClass}">${esc(band.shortLabel)} · ${esc(band.cefr)}</span>
        </div>

        <div class="grid-2" style="gap:10px;margin-bottom:16px;">
          <div class="stat-tile">
            <div class="stat-tile-label">Kazanılan Yıldız</div>
            <div class="stat-tile-value">⭐ ${student.stars}</div>
          </div>
          <div class="stat-tile">
            <div class="stat-tile-label">Bilinen Kartlar</div>
            <div class="stat-tile-value">✅ ${knownCards.length}</div>
          </div>
          <div class="stat-tile">
            <div class="stat-tile-label">Çözülen Test / Kutu</div>
            <div class="stat-tile-value">🎲 ${solvedEx.length}</div>
          </div>
          <div class="stat-tile">
            <div class="stat-tile-label">Kurulan Cümle</div>
            <div class="stat-tile-value">🧩 ${solvedBuilders.length}</div>
          </div>
        </div>

        <div style="margin-bottom:14px;">
          <div class="small muted" style="font-weight:700;margin-bottom:6px;">🔁 Evde Tekrar Edilecek Kelimeler (${retryCards.length})</div>
          ${
            retryCards.length
              ? `<div class="flex-row">${retryCards.map((c) => `<span class="tag-chip">${c.emoji} <strong>${esc(c.en)}</strong> (${esc(c.tr)})</span>`).join('')}</div>`
              : `<div class="small muted">Henüz tekrar listesine alınan kelime yok.</div>`
          }
        </div>

        <div class="flex-row mt-18">
          <button type="button" class="btn btn-primary" id="copyReportBtn">📋 WhatsApp Raporu Kopyala</button>
          <button type="button" class="btn btn-soft" id="printReportWorksheetBtn">🖨️ PDF Çalışma Kağıdı</button>
          <button type="button" class="btn btn-secondary" id="saveHistoryBtn">💾 Geçmişe Kaydet</button>
          <button type="button" class="btn btn-danger-soft btn-sm" id="resetLessonBtn">✨ Yeni Ders</button>
        </div>
      </section>

      <section class="panel">
        <div class="panel-header">
          <h3 class="panel-title">📝 Ödev & Öğretmen Notu</h3>
          <span class="small muted">Rapora ve PDF çalışma kağıdına eklenir</span>
        </div>

        <div style="margin-bottom:12px;">
          <div class="small muted" style="font-weight:700;margin-bottom:6px;">Hızlı Ödev Şablonları:</div>
          <div class="flex-row" style="gap:6px;">
            ${quickHomework
              .map(
                (hw, i) =>
                  `<button type="button" class="pill-btn" style="font-size:0.75rem;text-align:left;" data-quick-hw="${i}">＋ ${esc(hw.slice(0, 40))}...</button>`
              )
              .join('')}
          </div>
        </div>

        <div style="margin-bottom:12px;">
          <label class="small muted" style="display:block;font-weight:700;margin-bottom:5px;" for="teacherHwInput">Ev Ödevi:</label>
          <textarea class="textarea-input" id="teacherHwInput" style="min-height:76px;" placeholder="Öğrenciye verilecek kısa ödev...">${esc(student.homeworkText)}</textarea>
        </div>

        <div>
          <label class="small muted" style="display:block;font-weight:700;margin-bottom:5px;" for="teacherNoteInput">Öğretmen / Veli Geri Bildirimi:</label>
          <textarea class="textarea-input" id="teacherNoteInput" style="min-height:76px;" placeholder="Örn: Bugün yön tarifi kalıplarında çok hızlı ilerledi...">${esc(student.teacherNotes)}</textarea>
        </div>
      </section>
    </div>

    <section class="panel">
      <div class="panel-header">
        <h3 class="panel-title">🗂️ ${esc(student.name)} — Ders Geçmişi (${student.lessonHistory.length})</h3>
        <span class="small muted">Bu öğrencinin önceki ders kayıtları</span>
      </div>
      ${
        student.lessonHistory.length === 0
          ? `<div class="small muted">Henüz kaydedilmiş ders yok. Ders sonunda “💾 Geçmişe Kaydet” butonuna basabilirsin.</div>`
          : `
        <div class="vocab-list-grid">
          ${student.lessonHistory
            .map(
              (h) => `
            <div class="vocab-row-card">
              <div class="flex-between">
                <div class="flex-row">
                  <strong>📅 ${esc(h.date)}</strong>
                  <span class="tag-chip accent">${esc(h.bandLabel)}</span>
                  <span class="combo-pill">⭐ ${h.stars}</span>
                </div>
                <button type="button" class="btn btn-danger-soft btn-sm" data-del-log="${esc(h.id)}">Sil</button>
              </div>
              <div class="small muted">✅ ${h.masteredCount} kart · 🎲 ${h.solvedCount} test</div>
              ${h.retryWords?.length ? `<div class="small"><strong>Tekrar:</strong> ${h.retryWords.map(esc).join(', ')}</div>` : ''}
              ${h.homework ? `<div class="small"><strong>Ödev:</strong> ${esc(h.homework)}</div>` : ''}
              ${h.notes ? `<div class="small muted">${esc(h.notes)}</div>` : ''}
            </div>
          `
            )
            .join('')}
        </div>
      `
      }
    </section>
  `;
}

/* ==================== EVENT BINDINGS ==================== */
function triggerWorksheetPrint(band, student, notify) {
  const unit = band.units.find((u) => u.id === (student.unitId !== 'ALL' ? student.unitId : ui.activePlanUnitId)) || band.units[0];
  const cards = filterByUnit(getAllCardsForBand(band, student), student);
  const exercises = filterByUnit(band.exercises, student);
  const builders = filterByUnit(band.builders, student);
  const retryCards = getAllCardsForBand(band, student).filter((c) => student.retryCardIds.includes(c.id));
  const ok = openPrintableWorksheet({ student, band, unit, cards, exercises, builders, retryCards });
  if (!ok) notify('⚠️ Tarayıcı açılır pencereyi engelledi; lütfen izin ver.');
}

function bindTeacherChrome(container, ctx, band, student) {
  const { state, navigate, notify } = ctx;

  container.querySelectorAll('[data-band]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setTeacherBand(btn.dataset.band);
      playSfx('click', state.settings.sound);
      renderTeacherView(container, ctx, { rebuild: true });
    });
  });

  container.querySelector('#toggleStudentModeBtn')?.addEventListener('click', () => {
    store.studentMode = !store.studentMode;
    saveTeacherStore(store);
    playSfx('click', state.settings.sound);
    notify(store.studentMode ? '🙈 Öğrenci Ekranı Modu açıldı.' : '👁 Öğretmen Görünümü açıldı.');
    renderTeacherView(container, ctx, { rebuild: false });
  });

  container.querySelector('#backToPersonalBtn')?.addEventListener('click', () => navigate('dashboard'));

  container.querySelector('#studentProfileSelect')?.addEventListener('change', (e) => {
    store.activeStudentId = e.target.value;
    saveTeacherStore(store);
    ui.showAddStudentForm = false;
    playSfx('click', state.settings.sound);
    renderTeacherView(container, ctx, { rebuild: true });
  });

  container.querySelector('#toggleAddStudentBtn')?.addEventListener('click', () => {
    ui.showAddStudentForm = !ui.showAddStudentForm;
    renderTeacherView(container, ctx, { rebuild: false });
  });

  container.querySelector('#addStudentForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const created = addStudentProfile(store, { name: String(fd.get('name')), bandId: String(fd.get('bandId')) });
    ui.showAddStudentForm = false;
    playSfx('success', state.settings.sound);
    notify(`👤 “${created.name}” öğrenci profili oluşturuldu!`, 'xp');
    renderTeacherView(container, ctx, { rebuild: true });
  });

  container.querySelector('#deleteActiveStudentBtn')?.addEventListener('click', () => {
    if (!window.confirm(`“${student.name}” profili ve ders geçmişi silinsin mi?`)) return;
    deleteStudentProfile(store, student.id);
    ui.showAddStudentForm = false;
    renderTeacherView(container, ctx, { rebuild: true });
  });

  container.querySelector('#teacherUnitSelect')?.addEventListener('change', (e) => {
    student.unitId = e.target.value;
    saveTeacherStore(store);
    if (student.unitId !== 'ALL') ui.activePlanUnitId = student.unitId;
    renderTeacherView(container, ctx, { rebuild: true });
  });

  container.querySelectorAll('[data-add-star]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const n = Number(btn.dataset.addStar) || 1;
      student.stars += n;
      saveTeacherStore(store);
      playSfx(n >= 3 ? 'combo' : 'success', state.settings.sound);
      const starEl = container.querySelector('#teacherStarDisplay');
      if (starEl) starEl.textContent = `⭐ ${student.stars}`;
      notify(`⭐ ${student.name} +${n} Yıldız kazandı!`, 'xp');
    });
  });

  if (ui.timerRunning && !ui.timerIntervalId) {
    startTimerLoop(container, ctx);
  }

  container.querySelector('#timerToggleBtn')?.addEventListener('click', () => {
    if (ui.timerRunning) stopTimer();
    else {
      ui.timerRunning = true;
      startTimerLoop(container, ctx);
    }
    const btn = container.querySelector('#timerToggleBtn');
    if (btn) btn.textContent = ui.timerRunning ? '⏸' : '▶';
  });

  container.querySelector('#timerResetBtn')?.addEventListener('click', () => {
    stopTimer();
    ui.timerPresetMin = ui.timerPresetMin === 40 ? 50 : 40;
    ui.timerSecondsLeft = ui.timerPresetMin * 60;
    const readEl = container.querySelector('#teacherTimerReadout');
    const btn = container.querySelector('#timerToggleBtn');
    if (readEl) readEl.textContent = `⏱ ${formatTimer(ui.timerSecondsLeft)}`;
    if (btn) btn.textContent = '▶';
    notify(`⏱ Ders sayacı ${ui.timerPresetMin} dakikaya ayarlandı.`);
  });

  container.querySelectorAll('[data-ttab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.tab = btn.dataset.ttab;
      playSfx('click', state.settings.sound);
      renderTeacherView(container, ctx, { rebuild: false });
    });
  });
}

function startTimerLoop(container, ctx) {
  if (ui.timerIntervalId) clearInterval(ui.timerIntervalId);
  ui.timerIntervalId = setInterval(() => {
    if (ui.timerSecondsLeft > 0) {
      ui.timerSecondsLeft -= 1;
      const el = container.querySelector('#teacherTimerReadout');
      if (el) el.textContent = `⏱ ${formatTimer(ui.timerSecondsLeft)}`;
      if (ui.timerSecondsLeft === 0) {
        stopTimer();
        playSfx('combo', ctx.state.settings.sound);
        ctx.notify('⏱ Ders süresi tamamlandı! Ders Raporu zamanı.', 'badge');
      }
    }
  }, 1000);
}

function bindActiveTabEvents(container, ctx, band, student) {
  const { state, notify } = ctx;

  // --- TAB 1: PLAN ---
  container.querySelectorAll('[data-plan-unit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.activePlanUnitId = btn.dataset.planUnit;
      playSfx('click', state.settings.sound);
      renderTeacherView(container, ctx, { rebuild: false });
    });
  });

  container.querySelectorAll('[data-launch-unit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      student.unitId = btn.dataset.launchUnit;
      saveTeacherStore(store);
      ui.tab = btn.dataset.targetTab || 'cards';
      ui.cardRetryOnly = false;
      playSfx('click', state.settings.sound);
      renderTeacherView(container, ctx, { rebuild: true });
    });
  });

  container.querySelector('#printUnitWorksheetBtn')?.addEventListener('click', () => triggerWorksheetPrint(band, student, notify));

  // --- TAB 2: CARDS, MATCH & CUSTOM CARDS ---
  container.querySelectorAll('[data-csub]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.cardSubMode = btn.dataset.csub;
      if (ui.cardSubMode === 'match') {
        initTeacherMatch(filterByUnit(getAllCardsForBand(band, student), student));
      }
      renderTeacherView(container, ctx, { rebuild: false });
    });
  });

  container.querySelector('#tCardRetryOnlyBtn')?.addEventListener('click', () => {
    ui.cardRetryOnly = !ui.cardRetryOnly;
    renderTeacherView(container, ctx, { rebuild: true });
  });
  container.querySelector('#tShowAllCardsFallback')?.addEventListener('click', () => {
    ui.cardRetryOnly = false;
    student.unitId = 'ALL';
    saveTeacherStore(store);
    renderTeacherView(container, ctx, { rebuild: true });
  });
  container.querySelector('#tShuffleCardsBtn')?.addEventListener('click', () => {
    ui.cardDeck = shuffle(ui.cardDeck);
    ui.cardIdx = 0;
    ui.cardFlipped = false;
    playSfx('click', state.settings.sound);
    notify(`🔀 ${ui.cardDeck.length} kart karıştırıldı.`);
    renderTeacherView(container, ctx, { rebuild: false });
  });

  const nextCard = () => {
    if (!ui.cardDeck.length) return;
    ui.cardIdx = (ui.cardIdx + 1) % ui.cardDeck.length;
    ui.cardFlipped = false;
    renderTeacherView(container, ctx, { rebuild: false });
  };
  container.querySelector('#tNextCardBtn')?.addEventListener('click', nextCard);

  const toggleFlip = () => {
    ui.cardFlipped = !ui.cardFlipped;
    playSfx('flip', state.settings.sound);
    renderTeacherView(container, ctx, { rebuild: false });
  };
  container.querySelector('#tFlipCard')?.addEventListener('click', toggleFlip);
  container.querySelector('#tFlipCardBtn')?.addEventListener('click', toggleFlip);

  container.querySelector('#tMarkKnownBtn')?.addEventListener('click', () => {
    const card = ui.cardDeck[ui.cardIdx];
    if (!card) return;
    if (!student.knownCardIds.includes(card.id)) student.knownCardIds.push(card.id);
    student.retryCardIds = student.retryCardIds.filter((id) => id !== card.id);
    student.stars += 1;
    saveTeacherStore(store);
    playSfx('success', state.settings.sound);
    notify(`⭐ Harika! “${card.en}” bilindi (+1 ⭐)`, 'xp');
    if (ui.cardRetryOnly) {
      rebuildDecks(band, student);
      renderTeacherView(container, ctx, { rebuild: false });
    } else {
      nextCard();
    }
  });

  container.querySelector('#tMarkRetryBtn')?.addEventListener('click', () => {
    const card = ui.cardDeck[ui.cardIdx];
    if (!card) return;
    if (!student.retryCardIds.includes(card.id)) student.retryCardIds.push(card.id);
    student.knownCardIds = student.knownCardIds.filter((id) => id !== card.id);
    saveTeacherStore(store);
    playSfx('click', state.settings.sound);
    notify(`🔁 “${card.en}” tekrar listesine eklendi.`);
    nextCard();
  });

  // Wordwall Match interactions
  const restartMatch = () => {
    initTeacherMatch(filterByUnit(getAllCardsForBand(band, student), student));
    renderTeacherView(container, ctx, { rebuild: false });
  };
  container.querySelector('#tRestartMatchBtn')?.addEventListener('click', restartMatch);
  container.querySelector('#tPlayMatchAgainBtn')?.addEventListener('click', restartMatch);

  container.querySelectorAll('[data-tmtile]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.tmtile);
      const tile = ui.matchTiles[idx];
      if (!tile || ui.matchSolved.has(tile.pairId)) return;

      if (ui.matchSelected === null) {
        ui.matchSelected = idx;
        ui.matchWrong = [];
        playSfx('click', state.settings.sound);
        renderTeacherView(container, ctx, { rebuild: false });
        return;
      }
      if (ui.matchSelected === idx) {
        ui.matchSelected = null;
        renderTeacherView(container, ctx, { rebuild: false });
        return;
      }

      const prev = ui.matchTiles[ui.matchSelected];
      if (prev.pairId === tile.pairId && prev.side !== tile.side) {
        ui.matchSolved.add(tile.pairId);
        ui.matchSelected = null;
        ui.matchWrong = [];
        playSfx('success', state.settings.sound);
        if (ui.matchSolved.size === ui.matchTiles.length / 2) {
          ui.matchDone = true;
          student.stars += 3;
          saveTeacherStore(store);
          playSfx('combo', state.settings.sound);
          notify(`🏆 ${student.name} tüm çiftleri eşleştirdi! +3 🌟`, 'badge');
        }
        renderTeacherView(container, ctx, { rebuild: false });
      } else {
        ui.matchWrong = [ui.matchSelected, idx];
        ui.matchSelected = null;
        playSfx('miss', state.settings.sound);
        renderTeacherView(container, ctx, { rebuild: false });
        setTimeout(() => {
          ui.matchWrong = [];
          if (ui.tab === 'cards' && ui.cardSubMode === 'match' && !ui.matchDone) {
            renderTeacherView(container, ctx, { rebuild: false });
          }
        }, 420);
      }
    });
  });

  // Add Custom Teacher Card
  container.querySelector('#teacherAddCardForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const card = {
      id: `tcard-${Date.now()}`,
      bandId: band.id,
      unitId: student.unitId !== 'ALL' ? student.unitId : 'custom',
      emoji: String(fd.get('emoji') || '⭐').trim() || '⭐',
      en: String(fd.get('en')).trim(),
      tr: String(fd.get('tr')).trim(),
      example: String(fd.get('example') || '').trim(),
      note: String(fd.get('note') || '').trim(),
    };
    student.customCards.unshift(card);
    saveTeacherStore(store);
    playSfx('success', state.settings.sound);
    notify(`✓ “${card.en}” ${student.name} destesine eklendi!`, 'xp');
    rebuildDecks(band, student);
    renderTeacherView(container, ctx, { rebuild: false });
  });

  container.querySelectorAll('[data-del-tcard]').forEach((btn) => {
    btn.addEventListener('click', () => {
      student.customCards = student.customCards.filter((c) => c.id !== btn.dataset.delTcard);
      saveTeacherStore(store);
      rebuildDecks(band, student);
      renderTeacherView(container, ctx, { rebuild: false });
    });
  });

  // --- TAB 3: SENTENCE BUILDER ---
  const curBuilder = ui.builderDeck[ui.builderIdx];
  container.querySelectorAll('[data-tb-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (ui.builderEval) return;
      const i = Number(btn.dataset.tbPick);
      const [item] = ui.builderPool.splice(i, 1);
      if (item) ui.builderPlaced.push(item);
      playSfx('click', state.settings.sound);
      renderTeacherView(container, ctx, { rebuild: false });
    });
  });

  container.querySelectorAll('[data-tb-remove]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (ui.builderEval) return;
      const i = Number(btn.dataset.tbRemove);
      const [item] = ui.builderPlaced.splice(i, 1);
      if (item) ui.builderPool.push(item);
      playSfx('click', state.settings.sound);
      renderTeacherView(container, ctx, { rebuild: false });
    });
  });

  container.querySelector('#tBuilderClearBtn')?.addEventListener('click', () => {
    setupBuilderCard(curBuilder);
    renderTeacherView(container, ctx, { rebuild: false });
  });

  container.querySelector('#tBuilderAssistBtn')?.addEventListener('click', () => {
    if (!curBuilder || ui.builderEval) return;
    const expectedTokens = curBuilder.en.trim().split(/\s+/);
    const nextPos = ui.builderPlaced.length;
    if (nextPos >= expectedTokens.length) return;
    const want = expectedTokens[nextPos].toLowerCase();
    const poolIdx = ui.builderPool.findIndex((t) => t.text.toLowerCase() === want);
    if (poolIdx >= 0) {
      const [item] = ui.builderPool.splice(poolIdx, 1);
      ui.builderPlaced.push(item);
      playSfx('click', state.settings.sound);
      renderTeacherView(container, ctx, { rebuild: false });
    } else {
      notify('💡 Önce yanlış sıradaki kelimeyi çıkarıp tekrar dene.');
    }
  });

  container.querySelector('#tBuilderCheckBtn')?.addEventListener('click', () => {
    if (!curBuilder) return;
    const built = ui.builderPlaced.map((t) => t.text).join(' ');
    const ev = evaluateTranslation(built, curBuilder.en);
    ui.builderEval = ev;
    if (ev.score >= 95) {
      if (!student.solvedBuilderIds.includes(curBuilder.id)) student.solvedBuilderIds.push(curBuilder.id);
      student.stars += 2;
      saveTeacherStore(store);
      playSfx('combo', state.settings.sound);
      notify('⭐ Kusursuz cümle! +2 Yıldız', 'xp');
    } else {
      playSfx('miss', state.settings.sound);
    }
    renderTeacherView(container, ctx, { rebuild: false });
  });

  const nextBuilder = () => {
    if (!ui.builderDeck.length) return;
    ui.builderIdx = (ui.builderIdx + 1) % ui.builderDeck.length;
    setupBuilderCard(ui.builderDeck[ui.builderIdx]);
    renderTeacherView(container, ctx, { rebuild: false });
  };
  container.querySelector('#tBuilderNextBtn')?.addEventListener('click', nextBuilder);
  container.querySelector('#tNextBuilderSkip')?.addEventListener('click', nextBuilder);

  // --- TAB 4: MYSTERY BOXES & WORKSHEET ---
  container.querySelectorAll('[data-qsub]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.quizSubMode = btn.dataset.qsub;
      ui.activeBoxId = null;
      ui.quizPicked = null;
      ui.quizShowRule = false;
      renderTeacherView(container, ctx, { rebuild: false });
    });
  });

  container.querySelectorAll('[data-open-box]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.activeBoxId = btn.dataset.openBox;
      ui.quizPicked = null;
      ui.quizShowRule = false;
      playSfx('flip', state.settings.sound);
      renderTeacherView(container, ctx, { rebuild: false });
    });
  });

  container.querySelector('#resetBoxesBtn')?.addEventListener('click', () => {
    const ids = new Set(filterByUnit(band.exercises, student).map((e) => e.id));
    student.solvedExerciseIds = student.solvedExerciseIds.filter((id) => !ids.has(id));
    saveTeacherStore(store);
    playSfx('click', state.settings.sound);
    notify('🎲 Tüm kutular yeni oyun için sıfırlandı!');
    renderTeacherView(container, ctx, { rebuild: false });
  });

  const closeBox = () => {
    ui.activeBoxId = null;
    ui.quizPicked = null;
    ui.quizShowRule = false;
    renderTeacherView(container, ctx, { rebuild: false });
  };
  container.querySelector('#backToBoxesBtn')?.addEventListener('click', closeBox);
  container.querySelector('#backToBoxesDoneBtn')?.addEventListener('click', closeBox);

  const nextSeqQuiz = () => {
    const list = filterByUnit(band.exercises, student);
    if (!list.length) return;
    ui.quizIdx = (ui.quizIdx + 1) % list.length;
    ui.quizPicked = null;
    ui.quizShowRule = false;
    renderTeacherView(container, ctx, { rebuild: false });
  };
  container.querySelector('#tQuizNextBtn')?.addEventListener('click', nextSeqQuiz);
  container.querySelector('#tQuizNextDoneBtn')?.addEventListener('click', nextSeqQuiz);

  container.querySelector('#tToggleRuleHintBtn')?.addEventListener('click', () => {
    ui.quizShowRule = !ui.quizShowRule;
    renderTeacherView(container, ctx, { rebuild: false });
  });

  container.querySelectorAll('[data-tq-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (ui.quizPicked !== null) return;
      const list = filterByUnit(band.exercises, student);
      const item = ui.quizSubMode === 'boxes' ? list.find((x) => x.id === ui.activeBoxId) : list[ui.quizIdx % list.length];
      if (!item) return;

      ui.quizPicked = btn.dataset.tqOpt;
      const isRight = ui.quizPicked === item.answer;
      const reward = ui.quizSubMode === 'boxes' ? ui.boxRewards[item.id] || 1 : 1;

      if (isRight) {
        if (!student.solvedExerciseIds.includes(item.id)) student.solvedExerciseIds.push(item.id);
        student.stars += reward;
        saveTeacherStore(store);
        playSfx(reward >= 2 ? 'combo' : 'success', state.settings.sound);
        notify(`⭐ Doğru! +${reward} Yıldız`, 'xp');
      } else {
        playSfx('miss', state.settings.sound);
      }
      renderTeacherView(container, ctx, { rebuild: false });
    });
  });

  // --- TAB 5: SPEAKING SPINNER ---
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
        renderTeacherView(container, ctx, { rebuild: false });
      }
    }, 85);
  });

  // --- TAB 6: WHITEBOARD ---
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
      activeStroke = {
        tool: ui.wbTool,
        color: ui.wbColor,
        size: ui.wbSize,
        points: [getCoords(e)],
      };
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
      renderTeacherView(container, ctx, { rebuild: false });
    });
  });

  container.querySelectorAll('[data-wbcolor]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.wbColor = btn.dataset.wbcolor;
      if (ui.wbTool === 'eraser') ui.wbTool = 'pen';
      renderTeacherView(container, ctx, { rebuild: false });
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

  // --- TAB 7: REPORT & PDF ---
  const quickHomework = [
    'Tekrar listesindeki kelimeleri 1\'er İngilizce cümle içinde kullan.',
    'Bugünkü ünitenin 5 kelimesini deftere yazıp anlamlarını kapatarak tekrar et.',
    'Derste yaptığımız rol yapma diyaloğunu 4 satır yazılı olarak tamamla.',
    'Bugünkü gramer tahtası kalıbıyla kendi hayatından 3 cümle kur.'
  ];

  container.querySelectorAll('[data-quick-hw]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const text = quickHomework[Number(btn.dataset.quickHw)];
      if (!text) return;
      student.homeworkText = student.homeworkText ? `${student.homeworkText}\n• ${text}` : `• ${text}`;
      saveTeacherStore(store);
      renderTeacherView(container, ctx, { rebuild: false });
    });
  });

  container.querySelector('#teacherHwInput')?.addEventListener('input', (e) => {
    student.homeworkText = e.target.value;
    saveTeacherStore(store);
  });

  container.querySelector('#teacherNoteInput')?.addEventListener('input', (e) => {
    student.teacherNotes = e.target.value;
    saveTeacherStore(store);
  });

  container.querySelector('#printReportWorksheetBtn')?.addEventListener('click', () => triggerWorksheetPrint(band, student, notify));

  container.querySelector('#copyReportBtn')?.addEventListener('click', async () => {
    const allCards = getAllCardsForBand(band, student);
    const knownCount = allCards.filter((c) => student.knownCardIds.includes(c.id)).length;
    const retryWords = allCards.filter((c) => student.retryCardIds.includes(c.id)).map((c) => `${c.en} (${c.tr})`);
    const solvedExCount = band.exercises.filter((e) => student.solvedExerciseIds.includes(e.id)).length;
    const solvedBCount = band.builders.filter((b) => student.solvedBuilderIds.includes(b.id)).length;
    const today = new Date().toLocaleDateString('tr-TR');

    const lines = [
      `📘 İngilizce Birebir Ders Raporu (${today})`,
      `👤 Öğrenci: ${student.name || 'Belirtilmedi'}`,
      `🎓 Seviye: ${band.title}`,
      `⭐ Kazanılan Yıldız: ${student.stars}`,
      `✅ Bilinen Kart: ${knownCount} | 🧩 Kurulan Cümle: ${solvedBCount} | 🎲 Çözülen Test: ${solvedExCount}`,
      retryWords.length ? `🔁 Evde Tekrar Edilecekler: ${retryWords.join(', ')}` : '🌟 Tüm çalışılan kelimeler başarıyla pekiştirildi!',
      student.homeworkText ? `📝 Ev Ödevi:\n${student.homeworkText}` : '',
      student.teacherNotes ? `💬 Öğretmen Notu:\n${student.teacherNotes}` : '',
    ].filter(Boolean);

    const reportText = lines.join('\n');
    try {
      await navigator.clipboard.writeText(reportText);
      playSfx('success', state.settings.sound);
      notify('📋 Ders raporu panoya kopyalandı! WhatsApp\'a yapıştırabilirsin.', 'badge');
    } catch {
      window.prompt('Raporu kopyala:', reportText);
    }
  });

  container.querySelector('#saveHistoryBtn')?.addEventListener('click', () => {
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
    playSfx('success', state.settings.sound);
    notify(`💾 ${student.name} dersi geçmişe kaydedildi!`, 'xp');
    renderTeacherView(container, ctx, { rebuild: false });
  });

  container.querySelector('#resetLessonBtn')?.addEventListener('click', () => {
    if (!window.confirm(`${student.name} için bugünkü yıldızlar ve tekrar listesi sıfırlanacak (geçmiş & özel kartlar korunur). Devam edilsin mi?`)) return;
    resetStudentLesson(store);
    ui.cardRetryOnly = false;
    renderTeacherView(container, ctx, { rebuild: true });
    notify('✨ Yeni ders için tahta temizlendi!');
  });

  container.querySelectorAll('[data-del-log]').forEach((btn) => {
    btn.addEventListener('click', () => {
      student.lessonHistory = student.lessonHistory.filter((h) => h.id !== btn.dataset.delLog);
      saveTeacherStore(store);
      renderTeacherView(container, ctx, { rebuild: false });
    });
  });
}

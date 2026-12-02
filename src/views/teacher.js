/**
 * Öğretmen Alanı — İlkokul & Ortaokul (3–8. Sınıf · A1 → B1) Birebir Ders Stüdyosu
 * 6 canlı ders aracı:
 *   1) Ders Planı & Tahta (45 dk akış, kazanımlar, görsel gramer tahtası)
 *   2) Canlı Kart Egzersizi (emoji görselli 3D kartlar + Bildi / Tekrar Sor takibi)
 *   3) Cümle Kurma Tahtası (tıklanabilir kelime blokları + adım adım ipucu)
 *   4) Kutu Açma Oyunu (Baamboozle tarzı 1-12 gizemli kutular) & Sıralı Alıştırma
 *   5) Konuşma & Rol Yapma + Rastgele Konuşma Çarkı
 *   6) Ders Raporu & Ödev (WhatsApp/veli raporu tek tıkla kopyalama + geçmiş)
 * Not: Seslendirme (TTS) içermez.
 */
import { TEACHER_BANDS, getTeacherBand } from '../data/teacherCurriculum.js';
import { loadTeacherState, saveTeacherState, resetCurrentLesson } from '../engine/teacherStorage.js';
import { evaluateTranslation } from '../engine/evaluator.js';
import { playSfx } from '../engine/audio.js';
import { esc, shuffle } from '../engine/ui.js';

const tStore = loadTeacherState();

const ui = {
  tab: 'plan', // 'plan' | 'cards' | 'builder' | 'quiz' | 'speaking' | 'report'
  activePlanUnitId: null,
  // Live timer (seconds)
  timerPresetMin: 40,
  timerSecondsLeft: 40 * 60,
  timerRunning: false,
  timerIntervalId: null,
  // Flashcards state
  cardDeck: [],
  cardIdx: 0,
  cardFlipped: false,
  cardRetryOnly: false,
  // Sentence builder state
  builderDeck: [],
  builderIdx: 0,
  builderPool: [],
  builderPlaced: [],
  builderEval: null,
  // Quiz & Mystery Box state
  quizSubMode: 'boxes', // 'boxes' | 'list'
  boxRewards: {}, // exerciseId -> 1 | 2 | 3
  activeBoxId: null,
  quizIdx: 0,
  quizPicked: null,
  quizShowRule: false,
  // Speaking spinner state
  spinnerText: '',
  spinnerSpinning: false,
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
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

function filterByUnit(items) {
  if (tStore.unitId === 'ALL') return [...items];
  return items.filter((item) => item.unitId === tStore.unitId);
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

function ensureBoxRewards(band) {
  band.exercises.forEach((ex, i) => {
    if (!ui.boxRewards[ex.id]) {
      // Deterministic fun distribution: mostly 1-2 stars + 2 golden 3-star boxes
      ui.boxRewards[ex.id] = i % 5 === 4 ? 3 : i % 2 === 1 ? 2 : 1;
    }
  });
}

function rebuildDecks(band) {
  let cards = filterByUnit(band.flashcards);
  if (ui.cardRetryOnly) {
    cards = cards.filter((c) => tStore.retryCardIds.includes(c.id));
  }
  ui.cardDeck = cards;
  ui.cardIdx = 0;
  ui.cardFlipped = false;

  ui.builderDeck = filterByUnit(band.builders);
  ui.builderIdx = 0;
  setupBuilderCard(ui.builderDeck[0]);

  ensureBoxRewards(band);
  ui.activeBoxId = null;
  ui.quizIdx = 0;
  ui.quizPicked = null;
  ui.quizShowRule = false;

  if (!band.units.some((u) => u.id === ui.activePlanUnitId)) {
    ui.activePlanUnitId = tStore.unitId !== 'ALL' ? tStore.unitId : band.units[0]?.id || null;
  }
}

export function setTeacherBand(bandId) {
  if (TEACHER_BANDS.some((b) => b.id === bandId)) {
    tStore.bandId = bandId;
    tStore.unitId = 'ALL';
    saveTeacherState(tStore);
    ui.activePlanUnitId = null;
    ui.spinnerText = '';
    rebuildDecks(getTeacherBand(bandId));
  }
}

export function cleanupTeacherView() {
  stopTimer();
}

export function renderTeacherView(container, ctx, { rebuild = true } = {}) {
  const band = getTeacherBand(tStore.bandId);
  if (rebuild || (!ui.cardDeck.length && !ui.cardRetryOnly)) {
    rebuildDecks(band);
  }

  const retryCount = band.flashcards.filter((c) => tStore.retryCardIds.includes(c.id)).length;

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
            class="pill-btn ${tStore.studentMode ? 'btn-soft' : ''}"
            id="toggleStudentModeBtn"
            title="Ekran paylaşırken öğretmen notlarını ve ipuçlarını gizle"
          >
            ${tStore.studentMode ? '🙈 Öğrenci Ekranı (İpuçları Gizli)' : '👁 Öğretmen Görünümü'}
          </button>
          <button type="button" class="ghost-btn btn-sm" id="backToPersonalBtn">← Kişisel B1–C1 Panel</button>
        </div>
      </div>

      <div class="teacher-bar-bottom">
        <div class="teacher-control-group">
          <input
            type="text"
            class="text-input teacher-student-input"
            id="teacherStudentName"
            placeholder="Öğrenci adı (ör. Zeynep)"
            value="${esc(tStore.studentName)}"
          />
          <select class="select-input" id="teacherUnitSelect" aria-label="Ünite filtresi">
            <option value="ALL" ${tStore.unitId === 'ALL' ? 'selected' : ''}>Tüm Üniteler (${band.units.length})</option>
            ${band.units
              .map(
                (u) =>
                  `<option value="${esc(u.id)}" ${tStore.unitId === u.id ? 'selected' : ''}>Ünite ${u.number}: ${esc(u.trTitle)}</option>`
              )
              .join('')}
          </select>
        </div>

        <div class="teacher-control-group">
          <!-- Live Star Counter -->
          <div class="star-counter-box">
            <span class="star-count" id="teacherStarDisplay">⭐ ${tStore.stars}</span>
            <button type="button" class="btn btn-soft btn-sm" data-add-star="1">+1 ⭐</button>
            <button type="button" class="btn btn-primary btn-sm" data-add-star="3">+3 🌟</button>
          </div>

          <!-- Live Lesson Timer -->
          <div class="timer-box">
            <span class="timer-readout" id="teacherTimerReadout">⏱ ${formatTimer(ui.timerSecondsLeft)}</span>
            <button type="button" class="icon-btn" id="timerToggleBtn" title="Başlat / Duraklat">${ui.timerRunning ? '⏸' : '▶'}</button>
            <button type="button" class="icon-btn" id="timerResetBtn" title="Sıfırla (40 / 50 dk)">↺</button>
          </div>
        </div>
      </div>
    </section>

    <!-- 6 Classroom Tool Tabs -->
    <div class="mode-toolbar">
      <div class="mode-tabs" role="tablist">
        <button class="mode-tab ${ui.tab === 'plan' ? 'active' : ''}" data-ttab="plan">📋 Ders Planı & Tahta</button>
        <button class="mode-tab ${ui.tab === 'cards' ? 'active' : ''}" data-ttab="cards">🃏 Canlı Kartlar ${retryCount ? `(${retryCount} tekrar)` : ''}</button>
        <button class="mode-tab ${ui.tab === 'builder' ? 'active' : ''}" data-ttab="builder">🧩 Cümle Tahtası</button>
        <button class="mode-tab ${ui.tab === 'quiz' ? 'active' : ''}" data-ttab="quiz">🎲 Kutu Oyunu & Test</button>
        <button class="mode-tab ${ui.tab === 'speaking' ? 'active' : ''}" data-ttab="speaking">💬 Konuşma & Çark</button>
        <button class="mode-tab ${ui.tab === 'report' ? 'active' : ''}" data-ttab="report">📝 Ders Raporu & Ödev</button>
      </div>
    </div>

    <div id="teacherTabBody">
      ${renderActiveTab(band)}
    </div>
  `;

  bindTeacherChrome(container, ctx, band);
  bindActiveTabEvents(container, ctx, band);
}

function renderActiveTab(band) {
  if (ui.tab === 'plan') return renderPlanTab(band);
  if (ui.tab === 'cards') return renderCardsTab(band);
  if (ui.tab === 'builder') return renderBuilderTab(band);
  if (ui.tab === 'quiz') return renderQuizTab(band);
  if (ui.tab === 'speaking') return renderSpeakingTab(band);
  return renderReportTab(band);
}

/* ==================== TAB 1: LESSON PLAN & GRAMMAR BOARD ==================== */
function renderPlanTab(band) {
  const activeUnit = band.units.find((u) => u.id === ui.activePlanUnitId) || band.units[0];
  const unitCards = band.flashcards.filter((c) => c.unitId === activeUnit.id);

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
              <button type="button" class="btn btn-primary btn-sm" data-launch-unit="${esc(activeUnit.id)}" data-target-tab="cards">🃏 Kartlara Başla</button>
              <button type="button" class="btn btn-soft btn-sm" data-launch-unit="${esc(activeUnit.id)}" data-target-tab="quiz">🎲 Kutu Oyunu</button>
            </div>
          </div>

          ${
            !tStore.studentMode
              ? `
            <div class="hint-box" style="margin-top:0;margin-bottom:16px;">
              <strong>👩‍🏫 Isınma Aktivitesi (İlk 5 dk):</strong> ${esc(activeUnit.warmup)}
            </div>
          `
              : ''
          }

          <!-- Visual Grammar Mini-Board (always great for screen share!) -->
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
              !tStore.studentMode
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
              !tStore.studentMode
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

        <!-- Unit Vocabulary Preview Table -->
        <section class="panel">
          <div class="panel-header">
            <h3 class="panel-title">📚 Ünite Hedef Kelimeleri (${unitCards.length} Kelime)</h3>
            <button type="button" class="btn btn-secondary btn-sm" data-launch-unit="${esc(activeUnit.id)}" data-target-tab="builder">🧩 Bu Ünitede Cümle Kur →</button>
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

/* ==================== TAB 2: LIVE VISUAL FLASHCARDS ==================== */
function renderCardsTab(band) {
  const total = ui.cardDeck.length;
  const card = ui.cardDeck[ui.cardIdx];
  const retryCount = filterByUnit(band.flashcards).filter((c) => tStore.retryCardIds.includes(c.id)).length;

  const filterBar = `
    <div class="flex-between mb-16">
      <div class="flex-row">
        <button type="button" class="pill-btn ${!ui.cardRetryOnly ? 'btn-soft' : ''}" id="tCardAllBtn">Tüm Kartlar</button>
        <button type="button" class="pill-btn ${ui.cardRetryOnly ? 'btn-soft' : ''}" id="tCardRetryOnlyBtn">🔁 Tekrar Listesi (${retryCount})</button>
      </div>
      <div class="flex-row">
        <button type="button" class="btn btn-secondary btn-sm" id="tShuffleCardsBtn">🔀 Karıştır</button>
        <button type="button" class="btn btn-secondary btn-sm" id="tNextCardBtn">Atla →</button>
      </div>
    </div>
  `;

  if (!card) {
    return `
      <div class="study-stage">
        ${filterBar}
        <div class="panel" style="text-align:center;padding:42px 20px;">
          <div style="font-size:2.4rem;">🌟</div>
          <h3 style="margin:8px 0 6px;">${ui.cardRetryOnly ? 'Tekrar listesi tertemiz!' : 'Bu filtrede kart bulunamadı.'}</h3>
          <p class="muted small">Tüm kartlara dönüp çalışmaya devam edebilir veya başka bir ünite seçebilirsin.</p>
          <button type="button" class="btn btn-primary mt-12" id="tShowAllCardsFallback">Tüm Kartları Göster</button>
        </div>
      </div>
    `;
  }

  const pct = Math.round(((ui.cardIdx + 1) / total) * 100);
  const unitObj = band.units.find((u) => u.id === card.unitId);
  const isKnown = tStore.knownCardIds.includes(card.id);
  const isRetry = tStore.retryCardIds.includes(card.id);

  return `
    <div class="study-stage">
      ${filterBar}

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
                ${unitObj ? `<span class="tag-chip">${unitObj.emoji} ${esc(unitObj.trTitle)}</span>` : ''}
              </div>
              <span class="small muted">Ön Yüz (Öğrenciye Sor)</span>
            </div>

            <div class="card-center-body">
              <div class="teacher-card-emoji">${card.emoji}</div>
              <div class="card-direction-label">🇹🇷 BUNUN İNGİLİZCESİ NEDİR?</div>
              <p class="card-main-text" style="font-size:1.85rem;">${esc(card.tr)}</p>
            </div>

            <div class="card-footer-hint">
              <span>Cevabı açmak için karta tıkla</span>
              <span>İngilizce cümlede de kullandır!</span>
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
                <div style="font-family:var(--font-serif);font-size:1.22rem;font-weight:600;margin-top:4px;">“${esc(card.example)}”</div>
                ${
                  !tStore.studentMode && card.note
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
function renderBuilderTab(band) {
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
            : !tStore.studentMode
            ? `<div class="small muted mt-12"><strong>👩‍🏫 Öğretmen İpucu:</strong> ${esc(card.tip)}</div>`
            : ''
        }
      </div>
    </div>
  `;
}

/* ==================== TAB 4: MYSTERY BOX GAME (BAAMBOOZLE) & WORKSHEET ==================== */
function renderQuizTab(band) {
  const list = filterByUnit(band.exercises);
  const solvedCount = list.filter((x) => tStore.solvedExerciseIds.includes(x.id)).length;

  const headerBar = `
    <div class="flex-between mb-16">
      <div class="flex-row">
        <button type="button" class="pill-btn ${ui.quizSubMode === 'boxes' ? 'btn-soft' : ''}" data-qsub="boxes">🎲 Kutu Açma Oyunu (Baamboozle)</button>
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
                  const solved = tStore.solvedExerciseIds.includes(ex.id);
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

  // Sequential Worksheet Mode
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

/* ==================== TAB 5: 1-ON-1 SPEAKING & PROMPT SPINNER ==================== */
function renderSpeakingTab(band) {
  const roleplays = filterByUnit(band.roleplays);

  return `
    <!-- Fun Prompt Spinner (Wheel of Names inspired) -->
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

    <!-- 1-on-1 Role-Play Scenarios -->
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
                  !tStore.studentMode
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

/* ==================== TAB 6: SESSION REPORT & HOMEWORK ==================== */
function renderReportTab(band) {
  const knownCards = band.flashcards.filter((c) => tStore.knownCardIds.includes(c.id));
  const retryCards = band.flashcards.filter((c) => tStore.retryCardIds.includes(c.id));
  const solvedEx = band.exercises.filter((e) => tStore.solvedExerciseIds.includes(e.id));
  const solvedBuilders = band.builders.filter((b) => tStore.solvedBuilderIds.includes(b.id));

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
          <h3 class="panel-title">📊 Bugünkü Ders Özeti</h3>
          <span class="level-badge ${band.colorClass}">${esc(band.shortLabel)} · ${esc(band.cefr)}</span>
        </div>

        <div class="grid-2" style="gap:10px;margin-bottom:16px;">
          <div class="stat-tile">
            <div class="stat-tile-label">Kazanılan Yıldız</div>
            <div class="stat-tile-value">⭐ ${tStore.stars}</div>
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
          <button type="button" class="btn btn-primary" id="copyReportBtn">📋 Veli / WhatsApp Raporunu Kopyala</button>
          <button type="button" class="btn btn-secondary" id="saveHistoryBtn">💾 Geçmişe Kaydet</button>
          <button type="button" class="btn btn-danger-soft btn-sm" id="resetLessonBtn">✨ Yeni Ders Başlat</button>
        </div>
      </section>

      <section class="panel">
        <div class="panel-header">
          <h3 class="panel-title">📝 Ödev & Öğretmen Notu</h3>
          <span class="small muted">Otomatik olarak rapora eklenir</span>
        </div>

        <div style="margin-bottom:12px;">
          <div class="small muted" style="font-weight:700;margin-bottom:6px;">Hızlı Ödev Şablonları (tıkla ekle):</div>
          <div class="flex-row" style="gap:6px;">
            ${quickHomework
              .map(
                (hw, i) =>
                  `<button type="button" class="pill-btn" style="font-size:0.75rem;text-align:left;" data-quick-hw="${i}">＋ ${esc(hw.slice(0, 42))}...</button>`
              )
              .join('')}
          </div>
        </div>

        <div style="margin-bottom:12px;">
          <label class="small muted" style="display:block;font-weight:700;margin-bottom:5px;" for="teacherHwInput">Ev Ödevi:</label>
          <textarea class="textarea-input" id="teacherHwInput" style="min-height:76px;" placeholder="Öğrenciye verilecek kısa ödev...">${esc(tStore.homeworkText)}</textarea>
        </div>

        <div>
          <label class="small muted" style="display:block;font-weight:700;margin-bottom:5px;" for="teacherNoteInput">Öğretmen / Veli Geri Bildirimi:</label>
          <textarea class="textarea-input" id="teacherNoteInput" style="min-height:76px;" placeholder="Örn: Bugün yön tarifi kalıplarında çok hızlı ilerledi, sadece He/She -s takısına dikkat edelim...">${esc(tStore.teacherNotes)}</textarea>
        </div>
      </section>
    </div>

    <!-- Past Saved Lessons -->
    <section class="panel">
      <div class="panel-header">
        <h3 class="panel-title">🗂️ Kayıtlı Ders Geçmişi (${tStore.lessonHistory.length})</h3>
        <span class="small muted">Önceki derslerde hangi öğrenciyle ne işlediğini takip et</span>
      </div>
      ${
        tStore.lessonHistory.length === 0
          ? `<div class="small muted">Henüz kaydedilmiş ders yok. Ders sonunda “💾 Geçmişe Kaydet” butonuna basarak takip listesi oluşturabilirsin.</div>`
          : `
        <div class="vocab-list-grid">
          ${tStore.lessonHistory
            .map(
              (h) => `
            <div class="vocab-row-card">
              <div class="flex-between">
                <div class="flex-row">
                  <strong>👤 ${esc(h.studentName || 'Öğrenci')}</strong>
                  <span class="tag-chip accent">${esc(h.bandLabel)}</span>
                  <span class="combo-pill">⭐ ${h.stars}</span>
                </div>
                <button type="button" class="btn btn-danger-soft btn-sm" data-del-log="${esc(h.id)}">Sil</button>
              </div>
              <div class="small muted">📅 ${esc(h.date)} · ✅ ${h.masteredCount} kart · 🎲 ${h.solvedCount} test</div>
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
function bindTeacherChrome(container, ctx, band) {
  const { state, navigate, notify } = ctx;

  container.querySelectorAll('[data-band]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setTeacherBand(btn.dataset.band);
      playSfx('click', state.settings.sound);
      renderTeacherView(container, ctx, { rebuild: true });
    });
  });

  container.querySelector('#toggleStudentModeBtn')?.addEventListener('click', () => {
    tStore.studentMode = !tStore.studentMode;
    saveTeacherState(tStore);
    playSfx('click', state.settings.sound);
    notify(tStore.studentMode ? '🙈 Öğrenci Ekranı Modu açıldı (ipuçları gizlendi).' : '👁 Öğretmen Görünümü açıldı.');
    renderTeacherView(container, ctx, { rebuild: false });
  });

  container.querySelector('#backToPersonalBtn')?.addEventListener('click', () => navigate('dashboard'));

  container.querySelector('#teacherStudentName')?.addEventListener('input', (e) => {
    tStore.studentName = e.target.value;
    saveTeacherState(tStore);
  });

  container.querySelector('#teacherUnitSelect')?.addEventListener('change', (e) => {
    tStore.unitId = e.target.value;
    saveTeacherState(tStore);
    if (tStore.unitId !== 'ALL') ui.activePlanUnitId = tStore.unitId;
    renderTeacherView(container, ctx, { rebuild: true });
  });

  container.querySelectorAll('[data-add-star]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const n = Number(btn.dataset.addStar) || 1;
      tStore.stars += n;
      saveTeacherState(tStore);
      playSfx(n >= 3 ? 'combo' : 'success', state.settings.sound);
      const starEl = container.querySelector('#teacherStarDisplay');
      if (starEl) starEl.textContent = `⭐ ${tStore.stars}`;
      notify(`⭐ ${tStore.studentName ? tStore.studentName + ' ' : ''}+${n} Yıldız kazandı!`, 'xp');
    });
  });

  // Live Timer controls
  if (ui.timerRunning && !ui.timerIntervalId) {
    startTimerLoop(container, ctx);
  }

  container.querySelector('#timerToggleBtn')?.addEventListener('click', () => {
    if (ui.timerRunning) {
      stopTimer();
    } else {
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
        ctx.notify('⏱ Ders süresi tamamlandı! Kapanış ve Ders Raporu zamanı.', 'badge');
      }
    }
  }, 1000);
}

function bindActiveTabEvents(container, ctx, band) {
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
      tStore.unitId = btn.dataset.launchUnit;
      saveTeacherState(tStore);
      ui.tab = btn.dataset.targetTab || 'cards';
      ui.cardRetryOnly = false;
      playSfx('click', state.settings.sound);
      renderTeacherView(container, ctx, { rebuild: true });
    });
  });

  // --- TAB 2: LIVE CARDS ---
  container.querySelector('#tCardAllBtn')?.addEventListener('click', () => {
    ui.cardRetryOnly = false;
    renderTeacherView(container, ctx, { rebuild: true });
  });
  container.querySelector('#tCardRetryOnlyBtn')?.addEventListener('click', () => {
    ui.cardRetryOnly = true;
    renderTeacherView(container, ctx, { rebuild: true });
  });
  container.querySelector('#tShowAllCardsFallback')?.addEventListener('click', () => {
    ui.cardRetryOnly = false;
    tStore.unitId = 'ALL';
    saveTeacherState(tStore);
    renderTeacherView(container, ctx, { rebuild: true });
  });
  container.querySelector('#tShuffleCardsBtn')?.addEventListener('click', () => {
    ui.cardDeck = shuffle(ui.cardDeck);
    ui.cardIdx = 0;
    ui.cardFlipped = false;
    playSfx('click', state.settings.sound);
    notify(`🔀 ${ui.cardDeck.length} ders kartı karıştırıldı.`);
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
    if (!tStore.knownCardIds.includes(card.id)) tStore.knownCardIds.push(card.id);
    tStore.retryCardIds = tStore.retryCardIds.filter((id) => id !== card.id);
    tStore.stars += 1;
    saveTeacherState(tStore);
    playSfx('success', state.settings.sound);
    notify(`⭐ Harika! “${card.en}” bilindi (+1 ⭐)`, 'xp');
    if (ui.cardRetryOnly) {
      rebuildDecks(band);
      renderTeacherView(container, ctx, { rebuild: false });
    } else {
      nextCard();
    }
  });

  container.querySelector('#tMarkRetryBtn')?.addEventListener('click', () => {
    const card = ui.cardDeck[ui.cardIdx];
    if (!card) return;
    if (!tStore.retryCardIds.includes(card.id)) tStore.retryCardIds.push(card.id);
    tStore.knownCardIds = tStore.knownCardIds.filter((id) => id !== card.id);
    saveTeacherState(tStore);
    playSfx('click', state.settings.sound);
    notify(`🔁 “${card.en}” tekrar listesine eklendi.`);
    nextCard();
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
      if (!tStore.solvedBuilderIds.includes(curBuilder.id)) tStore.solvedBuilderIds.push(curBuilder.id);
      tStore.stars += 2;
      saveTeacherState(tStore);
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
    const ids = new Set(filterByUnit(band.exercises).map((e) => e.id));
    tStore.solvedExerciseIds = tStore.solvedExerciseIds.filter((id) => !ids.has(id));
    saveTeacherState(tStore);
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
    const list = filterByUnit(band.exercises);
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
      const list = filterByUnit(band.exercises);
      const item = ui.quizSubMode === 'boxes' ? list.find((x) => x.id === ui.activeBoxId) : list[ui.quizIdx % list.length];
      if (!item) return;

      ui.quizPicked = btn.dataset.tqOpt;
      const isRight = ui.quizPicked === item.answer;
      const reward = ui.quizSubMode === 'boxes' ? ui.boxRewards[item.id] || 1 : 1;

      if (isRight) {
        if (!tStore.solvedExerciseIds.includes(item.id)) tStore.solvedExerciseIds.push(item.id);
        tStore.stars += reward;
        saveTeacherState(tStore);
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

  // --- TAB 6: REPORT & HOMEWORK ---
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
      tStore.homeworkText = tStore.homeworkText ? `${tStore.homeworkText}\n• ${text}` : `• ${text}`;
      saveTeacherState(tStore);
      renderTeacherView(container, ctx, { rebuild: false });
    });
  });

  container.querySelector('#teacherHwInput')?.addEventListener('input', (e) => {
    tStore.homeworkText = e.target.value;
    saveTeacherState(tStore);
  });

  container.querySelector('#teacherNoteInput')?.addEventListener('input', (e) => {
    tStore.teacherNotes = e.target.value;
    saveTeacherState(tStore);
  });

  container.querySelector('#copyReportBtn')?.addEventListener('click', async () => {
    const knownCount = band.flashcards.filter((c) => tStore.knownCardIds.includes(c.id)).length;
    const retryWords = band.flashcards.filter((c) => tStore.retryCardIds.includes(c.id)).map((c) => `${c.en} (${c.tr})`);
    const solvedExCount = band.exercises.filter((e) => tStore.solvedExerciseIds.includes(e.id)).length;
    const solvedBCount = band.builders.filter((b) => tStore.solvedBuilderIds.includes(b.id)).length;
    const today = new Date().toLocaleDateString('tr-TR');

    const lines = [
      `📘 İngilizce Birebir Ders Raporu (${today})`,
      `👤 Öğrenci: ${tStore.studentName || 'Belirtilmedi'}`,
      `🎓 Seviye: ${band.title}`,
      `⭐ Kazanılan Yıldız: ${tStore.stars}`,
      `✅ Bilinen Kelime Kartı: ${knownCount} | 🧩 Kurulan Cümle: ${solvedBCount} | 🎲 Çözülen Alıştırma: ${solvedExCount}`,
      retryWords.length ? `🔁 Evde Tekrar Edilecekler: ${retryWords.join(', ')}` : '🌟 Tüm çalışılan kelimeler başarıyla pekiştirildi!',
      tStore.homeworkText ? `📝 Ev Ödevi:\n${tStore.homeworkText}` : '',
      tStore.teacherNotes ? `💬 Öğretmen Notu:\n${tStore.teacherNotes}` : '',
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
    const retryWords = band.flashcards.filter((c) => tStore.retryCardIds.includes(c.id)).map((c) => c.en);
    const entry = {
      id: `log-${Date.now()}`,
      date: new Date().toLocaleDateString('tr-TR'),
      studentName: tStore.studentName || 'Öğrenci',
      bandLabel: `${band.shortLabel} (${band.cefr})`,
      stars: tStore.stars,
      masteredCount: band.flashcards.filter((c) => tStore.knownCardIds.includes(c.id)).length,
      solvedCount: band.exercises.filter((e) => tStore.solvedExerciseIds.includes(e.id)).length,
      retryWords,
      homework: tStore.homeworkText,
      notes: tStore.teacherNotes,
    };
    tStore.lessonHistory.unshift(entry);
    saveTeacherState(tStore);
    playSfx('success', state.settings.sound);
    notify('💾 Ders geçmişe kaydedildi!', 'xp');
    renderTeacherView(container, ctx, { rebuild: false });
  });

  container.querySelector('#resetLessonBtn')?.addEventListener('click', () => {
    if (!window.confirm('Yıldızlar, çözülen kutular ve bugünkü tekrar listesi sıfırlanacak (Ders Geçmişi korunur). Yeni derse geçilsin mi?')) return;
    resetCurrentLesson(tStore);
    ui.cardRetryOnly = false;
    renderTeacherView(container, ctx, { rebuild: true });
    notify('✨ Yeni ders için tahta temizlendi!');
  });

  container.querySelectorAll('[data-del-log]').forEach((btn) => {
    btn.addEventListener('click', () => {
      tStore.lessonHistory = tStore.lessonHistory.filter((h) => h.id !== btn.dataset.delLog);
      saveTeacherState(tStore);
      renderTeacherView(container, ctx, { rebuild: false });
    });
  });
}

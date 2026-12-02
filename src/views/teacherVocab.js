/**
 * 3–8. Sınıf Ders Stüdyosu — Bölüm 2: 📚 Birleşik Kelime Stüdyosu (Tablet-First Impeccable)
 * Tek sade şeritte 7 etkileşimli kelime modu (eski çakışan "Kart & Eşleştir" sekmesi birleştirildi!):
 *   1) 🖥️ Sahne Sunumu (Spotlight — büyük görsel madalyon, hece çipleri, dokun-aç anlam, kaydırma)
 *   2) ▦ Kart Galerisi (2 sütunlu editoryal kartlar)
 *   3) 🃏 3D Kartlar (Çevirmeli hafıza kartları)
 *   4) ⚡ Eşleştirme (6 çiftli hızlı eşleştirme oyunu)
 *   5) 🔤 Harf & Yazım (Dokunmatik harf taşları + klavye)
 *   6) 🧩 Bağlamda Kelime (Örnek cümlede boşluk doldurma)
 *   7) ⚡ Hızlı Test (EN↔TR 4 şıklı + kombo)
 *   8) ＋ Özel Ekle (Derse özel kelime ekleme)
 * Not: Seslendirme (TTS) içermez.
 */
import { esc, shuffle } from '../engine/ui.js';
import { playSfx } from '../engine/audio.js';

export const vocabUi = {
  subMode: 'present', // 'present' | 'flip' | 'match' | 'spell' | 'cloze' | 'quiz' | 'add'
  presentLayout: 'spotlight', // 'spotlight' | 'gallery'
  filterStatus: 'all', // 'all' | 'new' | 'retry' | 'known'
  hideTr: false,
  hideEn: false,
  peekIds: new Set(),

  // Spotlight state
  spotlightIdx: 0,
  spotlightAskMode: false,
  spotlightRevealedTr: true,

  // 3D Flip Card state
  flipDeck: [],
  flipIdx: 0,
  flipFlipped: false,
  flipRetryOnly: false,

  // 6-Pair Speed Match state
  matchTiles: [],
  matchSelected: null,
  matchWrong: [],
  matchSolved: new Set(),
  matchDone: false,

  // Spelling state
  spellDeck: [],
  spellIdx: 0,
  spellPool: [],
  spellPlaced: [],
  spellTyped: '',
  spellStatus: null,

  // Cloze state
  clozeDeck: [],
  clozeIdx: 0,
  clozeOptions: [],
  clozePicked: null,

  // Rapid Quiz state
  quizDir: 'en-tr',
  quizDeck: [],
  quizIdx: 0,
  quizOptions: [],
  quizPicked: null,
  quizCombo: 0,
};

export function getPosTone(pos = '') {
  const p = pos.toLowerCase();
  if (p.includes('kalıp') || p.includes('phrasal') || p.includes('deyim')) return 'tone-phrase';
  if (p.includes('fiil')) return 'tone-verb';
  if (p.includes('sıfat') || p.includes('zarf')) return 'tone-adj';
  return 'tone-noun';
}

export function renderSyllableChips(syllables = '') {
  if (!syllables) return '';
  const parts = syllables
    .split(/[-·]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (!parts.length) return '';
  return `<div class="syllable-row" aria-label="Heceleme">${parts
    .map((p, idx) => `${idx > 0 ? '<span class="syllable-dot">·</span>' : ''}<span class="syllable-chip">${esc(p)}</span>`)
    .join('')}</div>`;
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function highlightWordInSentence(sentence, target) {
  if (!sentence) return '';
  if (!target) return esc(sentence);
  const re = new RegExp(`(${escapeRegExp(target)})`, 'ig');
  return esc(sentence).replace(re, '<mark class="vocab-mark">$1</mark>');
}

function blankWordInSentence(sentence, target) {
  if (!sentence || !target) return { text: '________', matched: false };
  const exactRe = new RegExp(`\\b${escapeRegExp(target)}\\b`, 'i');
  if (exactRe.test(sentence)) return { text: sentence.replace(exactRe, '________'), matched: true };
  const words = target.split(/\s+/);
  const stem = words[0].replace(/(e|y)$/i, '');
  if (stem.length >= 3) {
    const stemRe = new RegExp(`\\b${escapeRegExp(stem)}[a-z']*(?:\\s+${words.slice(1).map(escapeRegExp).join('\\s+')})?`, 'i');
    if (stemRe.test(sentence)) return { text: sentence.replace(stemRe, '________'), matched: true };
  }
  return { text: `${sentence}  →  (________)`, matched: false };
}

function cleanLetters(word) {
  return word.toLowerCase().replace(/[^a-z]/g, '');
}

function initMatchRound(pool) {
  const sample = shuffle(pool).slice(0, Math.min(6, pool.length));
  const tiles = [];
  sample.forEach((c) => {
    tiles.push({ uid: `en-${c.id}`, pairId: c.id, side: 'en', text: c.en, emoji: c.emoji });
    tiles.push({ uid: `tr-${c.id}`, pairId: c.id, side: 'tr', text: c.tr, emoji: '' });
  });
  vocabUi.matchTiles = shuffle(tiles);
  vocabUi.matchSelected = null;
  vocabUi.matchWrong = [];
  vocabUi.matchSolved = new Set();
  vocabUi.matchDone = false;
}

function setupSpellingCard(card) {
  vocabUi.spellStatus = null;
  vocabUi.spellTyped = '';
  vocabUi.spellPlaced = [];
  if (!card) {
    vocabUi.spellPool = [];
    return;
  }
  const letters = cleanLetters(card.en).split('');
  vocabUi.spellPool = shuffle(letters.map((ch, i) => ({ id: `${card.id}-l-${i}`, ch })));
}

function setupClozeCard(card, allBandCards) {
  vocabUi.clozePicked = null;
  if (!card) {
    vocabUi.clozeOptions = [];
    return;
  }
  const distractors = shuffle(allBandCards.filter((c) => c.id !== card.id && c.en.toLowerCase() !== card.en.toLowerCase()))
    .slice(0, 3)
    .map((c) => c.en);
  vocabUi.clozeOptions = shuffle([card.en, ...distractors]);
}

function setupQuizCard(card, allBandCards) {
  vocabUi.quizPicked = null;
  if (!card) {
    vocabUi.quizOptions = [];
    return;
  }
  const field = vocabUi.quizDir === 'en-tr' ? 'tr' : 'en';
  const distractors = shuffle(allBandCards.filter((c) => c.id !== card.id && c[field] !== card[field]))
    .slice(0, 3)
    .map((c) => c[field]);
  vocabUi.quizOptions = shuffle([card[field], ...distractors]);
}

export function focusWordInSpotlight(cardId, scopedList) {
  vocabUi.subMode = 'present';
  vocabUi.presentLayout = 'spotlight';
  vocabUi.filterStatus = 'all';
  const idx = scopedList.findIndex((c) => c.id === cardId);
  vocabUi.spotlightIdx = idx >= 0 ? idx : 0;
  vocabUi.spotlightRevealedTr = !vocabUi.spotlightAskMode;
}

export function rebuildVocabStudio(band, student, getAllCardsForBand, filterByUnit) {
  const allBandCards = getAllCardsForBand(band, student);
  const scoped = filterByUnit(allBandCards, student);
  vocabUi.peekIds = new Set();
  vocabUi.spotlightIdx = 0;
  vocabUi.spotlightRevealedTr = !vocabUi.spotlightAskMode;

  vocabUi.flipDeck = vocabUi.flipRetryOnly
    ? scoped.filter((c) => student.retryCardIds.includes(c.id))
    : [...scoped];
  vocabUi.flipIdx = 0;
  vocabUi.flipFlipped = false;

  initMatchRound(scoped);

  vocabUi.spellDeck = shuffle(scoped);
  vocabUi.spellIdx = 0;
  setupSpellingCard(vocabUi.spellDeck[0]);

  vocabUi.clozeDeck = shuffle(scoped);
  vocabUi.clozeIdx = 0;
  setupClozeCard(vocabUi.clozeDeck[0], allBandCards);

  vocabUi.quizDeck = shuffle(scoped);
  vocabUi.quizIdx = 0;
  vocabUi.quizCombo = 0;
  setupQuizCard(vocabUi.quizDeck[0], allBandCards);
}

export function renderVocabStudioTab({ band, student, getAllCardsForBand, filterByUnit }) {
  const allBandCards = getAllCardsForBand(band, student);
  const scoped = filterByUnit(allBandCards, student);
  const knownCount = scoped.filter((c) => student.knownCardIds.includes(c.id)).length;
  const retryCount = scoped.filter((c) => student.retryCardIds.includes(c.id)).length;

  // Sleek 1-Row Unified Studio Bar (replaces the old 200px double-banner!)
  const modeStrip = `
    <div class="lesson-substrip vocab-compact-strip">
      <div class="vocab-subtabs" role="tablist" aria-label="Kelime çalışma modları">
        <button type="button" class="pill-btn ${vocabUi.subMode === 'present' ? 'btn-soft' : ''}" data-vsub="present">🖥️ Sahne & Galeri</button>
        <button type="button" class="pill-btn ${vocabUi.subMode === 'flip' ? 'btn-soft' : ''}" data-vsub="flip">🃏 3D Kart</button>
        <button type="button" class="pill-btn ${vocabUi.subMode === 'match' ? 'btn-soft' : ''}" data-vsub="match">⚡ Eşleştir</button>
        <button type="button" class="pill-btn ${vocabUi.subMode === 'spell' ? 'btn-soft' : ''}" data-vsub="spell">🔤 Yazım</button>
        <button type="button" class="pill-btn ${vocabUi.subMode === 'cloze' ? 'btn-soft' : ''}" data-vsub="cloze">🧩 Bağlam</button>
        <button type="button" class="pill-btn ${vocabUi.subMode === 'quiz' ? 'btn-soft' : ''}" data-vsub="quiz">⚡ Test</button>
        <button type="button" class="pill-btn ${vocabUi.subMode === 'add' ? 'btn-soft' : ''}" data-vsub="add">＋ Ekle</button>
      </div>
      <div class="vocab-mini-counters">
        <span class="tag-chip" style="color:var(--success);font-variant-numeric:tabular-nums;">✅ ${knownCount}/${scoped.length}</span>
        ${retryCount ? `<span class="tag-chip" style="color:var(--warning);font-variant-numeric:tabular-nums;">🔁 ${retryCount}</span>` : ''}
      </div>
    </div>
  `;

  if (vocabUi.subMode === 'flip') return `${modeStrip}${renderFlipCardMode(band, student, retryCount)}`;
  if (vocabUi.subMode === 'match') return `${modeStrip}${renderMatchMode(student)}`;
  if (vocabUi.subMode === 'spell') return `${modeStrip}${renderSpellingMode(band)}`;
  if (vocabUi.subMode === 'cloze') return `${modeStrip}${renderClozeMode(band)}`;
  if (vocabUi.subMode === 'quiz') return `${modeStrip}${renderRapidQuizMode(band)}`;
  if (vocabUi.subMode === 'add') return `${modeStrip}${renderAddCustomVocabMode(student)}`;
  return `${modeStrip}${renderPresentMode(band, student, scoped)}`;
}

/* ==================== MODE 1: SPOTLIGHT PRESENTATION + EDITORIAL GALLERY ==================== */
function getFilteredPresentList(scoped, student) {
  if (vocabUi.filterStatus === 'known') return scoped.filter((c) => student.knownCardIds.includes(c.id));
  if (vocabUi.filterStatus === 'retry') return scoped.filter((c) => student.retryCardIds.includes(c.id));
  if (vocabUi.filterStatus === 'new') return scoped.filter((c) => !student.knownCardIds.includes(c.id) && !student.retryCardIds.includes(c.id));
  return scoped;
}

function renderPresentMode(band, student, scoped) {
  const list = getFilteredPresentList(scoped, student);

  const controlsBar = `
    <div class="flex-between mb-12" style="gap:8px;">
      <div class="flex-row" style="gap:6px;">
        <div class="vocab-view-toggle" role="group" aria-label="Sunum görünümü">
          <button type="button" class="vocab-view-btn ${vocabUi.presentLayout === 'spotlight' ? 'active' : ''}" data-vlayout="spotlight">🖥️ Sahne</button>
          <button type="button" class="vocab-view-btn ${vocabUi.presentLayout === 'gallery' ? 'active' : ''}" data-vlayout="gallery">▦ Galeri</button>
        </div>
        <button type="button" class="pill-btn ${vocabUi.filterStatus === 'all' ? 'btn-soft' : ''}" data-vfilter="all">Tümü (${scoped.length})</button>
        <button type="button" class="pill-btn ${vocabUi.filterStatus === 'new' ? 'btn-soft' : ''}" data-vfilter="new">🆕 Yeni</button>
        <button type="button" class="pill-btn ${vocabUi.filterStatus === 'retry' ? 'btn-soft' : ''}" data-vfilter="retry">🔁 Tekrar</button>
        <button type="button" class="pill-btn ${vocabUi.filterStatus === 'known' ? 'btn-soft' : ''}" data-vfilter="known">✅ Bildim</button>
      </div>

      ${
        vocabUi.presentLayout === 'spotlight'
          ? `
        <button type="button" class="pill-btn ${vocabUi.spotlightAskMode ? 'btn-soft' : ''}" id="toggleSpotAskModeBtn">
          ${vocabUi.spotlightAskMode ? '🙈 Anlam Gizli: Açık' : '🙈 Anlamı Gizle'}
        </button>
      `
          : `
        <div class="flex-row" style="gap:6px;">
          <button type="button" class="pill-btn ${vocabUi.hideTr ? 'btn-soft' : ''}" id="toggleHideTrBtn">
            ${vocabUi.hideTr ? '👁 Türkçeler' : '🙈 TR Gizle'}
          </button>
          <button type="button" class="pill-btn ${vocabUi.hideEn ? 'btn-soft' : ''}" id="toggleHideEnBtn">
            ${vocabUi.hideEn ? '👁 İngilizceler' : '🙈 EN Gizle'}
          </button>
        </div>
      `
      }
    </div>
  `;

  if (list.length === 0) {
    return `
      ${controlsBar}
      <div class="panel" style="text-align:center;padding:38px 18px;">
        <div style="font-size:2.2rem;">✨</div>
        <p class="muted" style="margin:8px 0 0;">Bu filtrede kelime yok. Yukarıdan "Tümü" seçeneğine geçebilirsin.</p>
      </div>
    `;
  }

  if (vocabUi.presentLayout === 'spotlight') {
    return `${controlsBar}${renderSpotlightDeck(band, student, list)}`;
  }
  return `${controlsBar}${renderEditorialGallery(band, student, list)}`;
}

function renderSpotlightDeck(band, student, list) {
  const safeIdx = ((vocabUi.spotlightIdx % list.length) + list.length) % list.length;
  vocabUi.spotlightIdx = safeIdx;
  const c = list[safeIdx];
  const isKnown = student.knownCardIds.includes(c.id);
  const isRetry = student.retryCardIds.includes(c.id);
  const unitObj = band.units.find((u) => u.id === c.unitId);
  const tone = getPosTone(c.pos);
  const showTr = !vocabUi.spotlightAskMode || vocabUi.spotlightRevealedTr;

  return `
    <div class="vocab-spotlight-stage">
      <article class="vocab-spotlight-card ${isKnown ? 'is-known' : isRetry ? 'is-retry' : ''}" id="vocabSpotlightCard">
        <div class="flex-between" style="gap:10px;">
          <div class="flex-row" style="gap:6px;">
            <span class="tag-chip accent">${unitObj ? `Ünite ${unitObj.number}: ${esc(unitObj.trTitle)}` : '⭐ Özel'}</span>
            ${c.pos ? `<span class="tag-chip">${esc(c.pos)}</span>` : ''}
            ${
              isKnown
                ? '<span class="tag-chip" style="color:var(--success);border-color:color-mix(in oklch, var(--success) 45%, var(--border));">✓ Öğrenildi</span>'
                : isRetry
                ? '<span class="tag-chip" style="color:var(--warning);border-color:color-mix(in oklch, var(--warning) 45%, var(--border));">🔁 Tekrar</span>'
                : ''
            }
          </div>
          <span class="small muted" style="font-weight:800;font-variant-numeric:tabular-nums;">${safeIdx + 1} / ${list.length}</span>
        </div>

        <div class="vocab-spotlight-hero">
          <div class="vocab-medallion ${tone}" aria-hidden="true">${c.emoji}</div>
          <div class="vocab-spotlight-titles">
            <h2 class="vocab-spotlight-word">${esc(c.en)}</h2>
            ${renderSyllableChips(c.syllables)}
          </div>
        </div>

        <button type="button" class="vocab-meaning-stage ${showTr ? '' : 'masked'}" id="vSpotRevealTrBtn">
          ${
            showTr
              ? `<div>
                   <div class="vocab-context-kicker" style="color:var(--primary);margin-bottom:2px;">🇹🇷 TÜRKÇE ANLAMI</div>
                   <div class="vocab-meaning-tr">${esc(c.tr)}</div>
                 </div>
                 <span class="small muted">${vocabUi.spotlightAskMode ? 'Gizlemek için dokun' : ''}</span>`
              : `<div style="font-weight:700;font-size:1rem;">👁 Türkçe Anlamını Göster</div>
                 <span class="tag-chip accent">Aç</span>`
          }
        </button>

        <div class="vocab-context-strip">
          <div class="vocab-context-col">
            <span class="vocab-context-kicker">🧩 Doğal Kalıp</span>
            <div class="vocab-chunk-pill">${esc(c.chunk || c.en)}</div>
          </div>
          <div class="vocab-context-col">
            <span class="vocab-context-kicker">💬 Örnek Cümle</span>
            <p class="vocab-spotlight-sentence">“${c.example ? highlightWordInSentence(c.example, c.en) : esc(c.en)}”</p>
          </div>
        </div>

        <div class="vocab-spotlight-dock">
          <button type="button" class="btn btn-secondary" id="vSpotPrevBtn" aria-label="Önceki kelime">← Önceki</button>
          <button type="button" class="btn btn-danger-soft" data-vmark-retry="${esc(c.id)}" data-vspot-advance="1">🔁 Tekrar</button>
          <button type="button" class="btn btn-success" data-vmark-known="${esc(c.id)}" data-vspot-advance="1">✅ Öğrendim (+1 ⭐)</button>
          <button type="button" class="btn btn-primary" id="vSpotNextBtn" aria-label="Sonraki kelime">Sonraki →</button>
        </div>
      </article>

      <div class="vocab-filmstrip" role="tablist" aria-label="Ünite kelimeleri">
        ${list
          .map((item, i) => {
            const st = student.knownCardIds.includes(item.id)
              ? 'known'
              : student.retryCardIds.includes(item.id)
              ? 'retry'
              : '';
            return `
              <button type="button" class="vocab-film-chip ${i === safeIdx ? 'active' : ''}" data-vspot-jump="${i}">
                <span class="vocab-status-dot ${st}"></span>
                <span>${item.emoji} ${esc(item.en)}</span>
              </button>
            `;
          })
          .join('')}
      </div>
    </div>
  `;
}

function renderEditorialGallery(band, student, list) {
  return `
    <div class="vocab-study-grid">
      ${list
        .map((c, idx) => {
          const isKnown = student.knownCardIds.includes(c.id);
          const isRetry = student.retryCardIds.includes(c.id);
          const peeked = vocabUi.peekIds.has(c.id);
          const maskEn = vocabUi.hideEn && !peeked;
          const maskTr = vocabUi.hideTr && !peeked;
          const unitObj = band.units.find((u) => u.id === c.unitId);
          const tone = getPosTone(c.pos);

          return `
            <article class="vocab-study-card ${isKnown ? 'is-known' : isRetry ? 'is-retry' : ''}">
              <div class="vocab-card-top">
                <div class="vocab-medallion sm ${tone}" aria-hidden="true">${c.emoji}</div>
                <div class="vocab-card-identity">
                  <div class="vocab-card-word-row">
                    <button type="button" class="vocab-reveal-box ${maskEn ? 'masked' : ''}" data-vpeek="${esc(c.id)}">
                      <span class="vocab-en-big">${maskEn ? '•••••• (aç)' : esc(c.en)}</span>
                    </button>
                    <button type="button" class="vocab-reveal-box ${maskTr ? 'masked' : ''}" data-vpeek="${esc(c.id)}">
                      <span class="vocab-tr-pill">${maskTr ? '•••• (aç)' : esc(c.tr)}</span>
                    </button>
                  </div>
                  <div class="flex-row" style="gap:6px;margin-top:2px;">
                    ${!maskEn ? renderSyllableChips(c.syllables) : ''}
                    ${c.pos ? `<span class="tag-chip">${esc(c.pos)}</span>` : ''}
                    ${unitObj ? `<span class="tag-chip">Ü${unitObj.number}</span>` : '<span class="tag-chip accent">⭐ Özel</span>'}
                  </div>
                </div>
              </div>

              <div class="vocab-card-body">
                ${
                  c.example
                    ? `<p class="vocab-example-line">“${maskEn ? esc(blankWordInSentence(c.example, c.en).text) : highlightWordInSentence(c.example, c.en)}”</p>`
                    : ''
                }
                ${c.chunk && !maskEn ? `<div class="small muted">🧩 Kalıp: <strong>${esc(c.chunk)}</strong></div>` : ''}
              </div>

              <div class="flex-between" style="padding-top:10px;border-top:1px solid var(--border);margin-top:auto;">
                <button type="button" class="pill-btn" data-vgal-spot="${idx}">🖥️ Sahnede Aç</button>
                <div class="flex-row" style="gap:6px;">
                  <button type="button" class="btn btn-danger-soft btn-sm" data-vmark-retry="${esc(c.id)}">🔁</button>
                  <button type="button" class="btn btn-success btn-sm" data-vmark-known="${esc(c.id)}">✅ Öğrendim (+1 ⭐)</button>
                </div>
              </div>
            </article>
          `;
        })
        .join('')}
    </div>
  `;
}

/* ==================== MODE 2: 3D FLIP CARDS (CONSOLIDATED) ==================== */
function renderFlipCardMode(band, student, retryCount) {
  const total = vocabUi.flipDeck.length;
  const card = vocabUi.flipDeck[vocabUi.flipIdx];

  const bar = `
    <div class="flex-between mb-12">
      <button type="button" class="pill-btn ${vocabUi.flipRetryOnly ? 'btn-soft' : ''}" id="vFlipRetryOnlyBtn">🔁 Sadece Tekrar (${retryCount})</button>
      <div class="flex-row" style="gap:6px;">
        <button type="button" class="btn btn-secondary btn-sm" id="vFlipShuffleBtn">🔀 Karıştır</button>
        <button type="button" class="btn btn-secondary btn-sm" id="vFlipNextBtn">Atla →</button>
      </div>
    </div>
  `;

  if (!card) {
    return `
      <div class="study-stage">
        ${bar}
        <div class="panel" style="text-align:center;padding:40px 20px;">
          <div style="font-size:2.4rem;">🌟</div>
          <h3 style="margin:8px 0 6px;">${vocabUi.flipRetryOnly ? 'Tekrar listesi tertemiz!' : 'Bu filtrede kart bulunamadı.'}</h3>
          <button type="button" class="btn btn-primary mt-12" id="vFlipShowAllBtn">Tüm Kartları Göster</button>
        </div>
      </div>
    `;
  }

  const pct = Math.round(((vocabUi.flipIdx + 1) / total) * 100);
  const unitObj = band.units.find((u) => u.id === card.unitId);

  return `
    <div class="study-stage">
      ${bar}
      <div class="session-bar">
        <span class="small muted" style="font-weight:700;font-variant-numeric:tabular-nums;">Kart ${vocabUi.flipIdx + 1} / ${total}</span>
        <div class="session-progress-track"><div class="session-progress-fill" style="width:${pct}%"></div></div>
      </div>

      <div class="flip-scene">
        <div class="flip-card ${vocabUi.flipFlipped ? 'is-flipped' : ''}" id="vFlipCard">
          <div class="flip-face front">
            <div class="card-meta-row">
              <div class="card-meta-left">
                <span class="level-badge ${band.colorClass}">${esc(band.shortLabel)} · ${esc(band.cefr)}</span>
                ${unitObj ? `<span class="tag-chip">${unitObj.emoji} ${esc(unitObj.trTitle)}</span>` : '<span class="tag-chip accent">⭐ Özel</span>'}
              </div>
              <span class="small muted">Ön Yüz</span>
            </div>
            <div class="card-center-body">
              <div class="teacher-card-emoji">${card.emoji}</div>
              <div class="card-direction-label">🇹🇷 BUNUN İNGİLİZCESİ NEDİR?</div>
              <p class="card-main-text" style="font-size:1.85rem;">${esc(card.tr)}</p>
            </div>
            <div class="card-footer-hint"><span>Cevabı görmek için karta dokun</span></div>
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
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="teacher-card-actions">
        <button type="button" class="btn btn-secondary" id="vFlipToggleBtn">↻ Çevir</button>
        <button type="button" class="btn btn-danger-soft" id="vFlipMarkRetryBtn">🔁 Tekrar Et</button>
        <button type="button" class="btn btn-success" id="vFlipMarkKnownBtn">✅ Bildim (+1 ⭐)</button>
      </div>
    </div>
  `;
}

/* ==================== MODE 3: 6-PAIR SPEED MATCH (CONSOLIDATED) ==================== */
function renderMatchMode(student) {
  return `
    <div class="study-stage">
      <div class="panel">
        <div class="panel-header">
          <div>
            <h3 class="panel-title">⚡ Eşleştirme Oyunu</h3>
            <span class="small muted">6 İngilizce kelimeyi Türkçe anlamlarıyla eşleştir!</span>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="vRestartMatchBtn">↻ Yeni 6 Çift</button>
        </div>
        ${
          vocabUi.matchDone
            ? `
          <div style="text-align:center;padding:34px 16px;">
            <div style="font-size:2.6rem;">🏆</div>
            <h3 style="margin:8px 0 4px;">Tebrikler ${esc(student.name)}! (+3 🌟)</h3>
            <p class="muted small">Tüm 6 kelime çiftini hatasız eşleştirdin!</p>
            <button type="button" class="btn btn-primary mt-12" id="vPlayMatchAgainBtn">⚡ Yeni Tur Başlat</button>
          </div>
        `
            : `
          <div class="match-grid">
            ${vocabUi.matchTiles
              .map((t, i) => {
                const isMatched = vocabUi.matchSolved.has(t.pairId);
                const isSel = vocabUi.matchSelected === i;
                const isWrong = vocabUi.matchWrong.includes(i);
                return `
                  <button type="button" class="match-tile ${isMatched ? 'matched' : ''} ${isSel ? 'selected' : ''} ${isWrong ? 'wrong' : ''}" data-vmtile="${i}">
                    ${t.emoji ? `<span style="font-size:1.35rem;">${t.emoji}</span>` : ''}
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

/* ==================== MODE 4: SPELLING & ANAGRAM LAB ==================== */
function renderSpellingMode(band) {
  const card = vocabUi.spellDeck[vocabUi.spellIdx];
  if (!card) return `<div class="panel">Bu filtrede kelime bulunamadı.</div>`;

  const total = vocabUi.spellDeck.length;
  const pct = Math.round(((vocabUi.spellIdx + 1) / total) * 100);
  const blanked = blankWordInSentence(card.example, card.en);
  const targetClean = cleanLetters(card.en);
  const builtStr = vocabUi.spellPlaced.map((p) => p.ch).join('');
  const tone = getPosTone(card.pos);

  return `
    <div class="study-stage">
      <div class="session-bar">
        <span class="small muted" style="font-weight:700;font-variant-numeric:tabular-nums;">🔤 Yazım ${vocabUi.spellIdx + 1} / ${total}</span>
        <div class="session-progress-track"><div class="session-progress-fill" style="width:${pct}%"></div></div>
        <button type="button" class="btn btn-secondary btn-sm" id="vSpellNextSkip">Atla →</button>
      </div>

      <div class="translation-card">
        <div class="card-meta-row">
          <div class="card-meta-left">
            <span class="level-badge ${band.colorClass}">${esc(band.shortLabel)}</span>
            ${card.pos ? `<span class="tag-chip">${esc(card.pos)}</span>` : ''}
            <span class="tag-chip accent">${targetClean.length} harf</span>
          </div>
          <span class="small muted">Harflere dokun veya aşağıya yaz</span>
        </div>

        <div class="prompt-sentence-box" style="text-align:center;">
          <div style="display:flex;justify-content:center;margin-bottom:10px;">
            <div class="vocab-medallion sm ${tone}" aria-hidden="true">${card.emoji}</div>
          </div>
          <div class="card-direction-label">🇹🇷 BU KELİMENİN İNGİLİZCESİNİ YAZ</div>
          <p class="prompt-sentence" style="font-size:1.65rem;">${esc(card.tr)}</p>
          ${card.example ? `<div class="card-sub-text" style="margin-top:8px;">“${esc(blanked.text)}”</div>` : ''}
        </div>

        <div class="tile-dropzone" style="justify-content:center;min-height:60px;">
          ${
            vocabUi.spellPlaced.length
              ? vocabUi.spellPlaced
                  .map((p, i) => `<button type="button" class="letter-tile placed" data-vsp-rem="${i}">${esc(p.ch)}</button>`)
                  .join('')
              : `<span class="muted small">Harf taşlarına sırayla dokun (${targetClean.length} harf)...</span>`
          }
        </div>

        <div class="tile-bank" style="justify-content:center;">
          ${vocabUi.spellPool
            .map((p, i) => `<button type="button" class="letter-tile" data-vsp-pick="${i}">${esc(p.ch)}</button>`)
            .join('')}
        </div>

        <form id="vSpellTypeForm" class="flex-row mt-18">
          <input
            type="text"
            class="text-input"
            id="vSpellInput"
            value="${esc(vocabUi.spellTyped || builtStr)}"
            placeholder="Veya doğrudan klavyeyle yaz (ör. ${card.en.slice(0, 1)}...)"
            autocomplete="off"
            spellcheck="false"
            style="flex:1 1 200px;"
            ${vocabUi.spellStatus === 'right' ? 'disabled' : ''}
          />
          ${
            vocabUi.spellStatus !== 'right'
              ? `<button type="submit" class="btn btn-primary">Kontrol Et (+2 ⭐)</button>`
              : `<button type="button" class="btn btn-primary" id="vSpellNextBtn">Sonraki Kelime →</button>`
          }
        </form>

        <div class="flex-between mt-12">
          <div class="flex-row">
            <button type="button" class="btn btn-secondary btn-sm" id="vSpellResetBtn">↺ Sıfırla</button>
            ${
              vocabUi.spellStatus !== 'right'
                ? `<button type="button" class="btn btn-soft btn-sm" id="vSpellHintBtn">💡 Sonraki Harfi Aç</button>`
                : ''
            }
          </div>
          ${card.syllables && vocabUi.spellStatus ? renderSyllableChips(card.syllables) : ''}
        </div>

        ${
          vocabUi.spellStatus
            ? `
          <div class="diff-result-panel ${vocabUi.spellStatus === 'right' ? 'perfect' : 'miss'}">
            <strong>
              ${
                vocabUi.spellStatus === 'right'
                  ? `🎉 Harika yazım! “${esc(card.en)}” (+2 ⭐)`
                  : `💡 Doğru yazılışı: “${esc(card.en)}” (Tekrara eklendi)`
              }
            </strong>
            ${card.example ? `<div class="grammar-insight">${highlightWordInSentence(card.example, card.en)}</div>` : ''}
          </div>
        `
            : ''
        }
      </div>
    </div>
  `;
}

/* ==================== MODE 5: CONTEXT CLOZE ==================== */
function renderClozeMode(band) {
  const card = vocabUi.clozeDeck[vocabUi.clozeIdx];
  if (!card) return `<div class="panel">Bu filtrede kelime bulunamadı.</div>`;

  const total = vocabUi.clozeDeck.length;
  const pct = Math.round(((vocabUi.clozeIdx + 1) / total) * 100);
  const blanked = blankWordInSentence(card.example, card.en);
  const answered = vocabUi.clozePicked !== null;
  const isRight = vocabUi.clozePicked === card.en;

  return `
    <div class="study-stage">
      <div class="session-bar">
        <span class="small muted" style="font-weight:700;font-variant-numeric:tabular-nums;">🧩 Bağlam ${vocabUi.clozeIdx + 1} / ${total}</span>
        <div class="session-progress-track"><div class="session-progress-fill" style="width:${pct}%"></div></div>
        <button type="button" class="btn btn-secondary btn-sm" id="vClozeSkipBtn">Sonraki →</button>
      </div>

      <div class="translation-card">
        <div class="prompt-sentence-box">
          <div class="card-direction-label">${card.emoji} BOŞLUĞU TAMAMLA</div>
          <p class="prompt-sentence" style="font-size:1.38rem;">“${esc(blanked.text)}”</p>
          <div class="card-sub-text">🇹🇷 İpucu anlamı: <strong>${esc(card.tr)}</strong></div>
        </div>

        <div class="choice-grid">
          ${vocabUi.clozeOptions
            .map((opt, i) => {
              let cls = '';
              if (answered) {
                if (opt === card.en) cls = 'correct';
                else if (opt === vocabUi.clozePicked) cls = 'wrong';
              }
              return `
                <button type="button" class="choice-btn ${cls}" data-vcloze-opt="${esc(opt)}" ${answered ? 'disabled' : ''}>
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
          <div class="diff-result-panel ${isRight ? 'perfect' : 'miss'}">
            <div class="flex-between">
              <strong>${isRight ? '✅ Doğru bağlam! (+1 ⭐)' : `❌ Doğru kelime: “${esc(card.en)}” (Tekrara eklendi)`}</strong>
              <button type="button" class="btn btn-primary btn-sm" id="vClozeNextBtn">Sonraki Cümle →</button>
            </div>
            <div class="grammar-insight"><div>${highlightWordInSentence(card.example, card.en)}</div></div>
          </div>
        `
            : ''
        }
      </div>
    </div>
  `;
}

/* ==================== MODE 6: RAPID EN <-> TR QUIZ ==================== */
function renderRapidQuizMode(band) {
  const card = vocabUi.quizDeck[vocabUi.quizIdx];
  if (!card) return `<div class="panel">Bu filtrede kelime bulunamadı.</div>`;

  const total = vocabUi.quizDeck.length;
  const pct = Math.round(((vocabUi.quizIdx + 1) / total) * 100);
  const isEnToTr = vocabUi.quizDir === 'en-tr';
  const promptText = isEnToTr ? card.en : card.tr;
  const correctAns = isEnToTr ? card.tr : card.en;
  const answered = vocabUi.quizPicked !== null;
  const isRight = vocabUi.quizPicked === correctAns;
  const tone = getPosTone(card.pos);

  return `
    <div class="study-stage">
      <div class="flex-between mb-12">
        <div class="flex-row">
          <button type="button" class="pill-btn ${isEnToTr ? 'btn-soft' : ''}" data-vqdir="en-tr">🇬🇧 EN → 🇹🇷 TR</button>
          <button type="button" class="pill-btn ${!isEnToTr ? 'btn-soft' : ''}" data-vqdir="tr-en">🇹🇷 TR → 🇬🇧 EN</button>
        </div>
        ${vocabUi.quizCombo >= 2 ? `<span class="combo-pill">🔥 ${vocabUi.quizCombo}x Seri!</span>` : `<span class="tag-chip" style="font-variant-numeric:tabular-nums;">${vocabUi.quizIdx + 1} / ${total}</span>`}
      </div>

      <div class="session-bar">
        <span class="small muted" style="font-weight:700;">⚡ Hızlı Test</span>
        <div class="session-progress-track"><div class="session-progress-fill" style="width:${pct}%"></div></div>
        <button type="button" class="btn btn-secondary btn-sm" id="vQuizSkipBtn">Atla →</button>
      </div>

      <div class="translation-card">
        <div class="prompt-sentence-box" style="text-align:center;">
          <div style="display:flex;justify-content:center;margin-bottom:10px;">
            <div class="vocab-medallion sm ${tone}" aria-hidden="true">${card.emoji}</div>
          </div>
          <div class="card-direction-label">${isEnToTr ? '🇬🇧 BUNUN TÜRKÇESİ NEDİR?' : '🇹🇷 BUNUN İNGİLİZCESİ NEDİR?'}</div>
          <p class="prompt-sentence" style="font-size:1.75rem;">${esc(promptText)}</p>
          ${isEnToTr && card.chunk ? `<div class="card-sub-text">Kalıp: ${esc(card.chunk)}</div>` : ''}
        </div>

        <div class="choice-grid">
          ${vocabUi.quizOptions
            .map((opt, i) => {
              let cls = '';
              if (answered) {
                if (opt === correctAns) cls = 'correct';
                else if (opt === vocabUi.quizPicked) cls = 'wrong';
              }
              return `
                <button type="button" class="choice-btn ${cls}" data-vquiz-opt="${esc(opt)}" ${answered ? 'disabled' : ''}>
                  <span class="kbd">${i + 1}</span>
                  <span>${esc(opt)}</span>
                </button>
              `;
            })
            .join('')}
        </div>

        ${
          answered
            ? `
          <div class="diff-result-panel ${isRight ? 'perfect' : 'miss'}">
            <div class="flex-between">
              <strong>${isRight ? `✅ Süper! (+${vocabUi.quizCombo >= 3 ? 2 : 1} ⭐)` : `❌ Doğru cevap: “${esc(correctAns)}” (Tekrara eklendi)`}</strong>
              <button type="button" class="btn btn-primary btn-sm" id="vQuizNextBtn">Sonraki Kelime →</button>
            </div>
            ${card.example ? `<div class="grammar-insight">${highlightWordInSentence(card.example, card.en)}</div>` : ''}
          </div>
        `
            : ''
        }
      </div>
    </div>
  `;
}

/* ==================== MODE 7: ADD CUSTOM WORD (UNIFIED) ==================== */
function renderAddCustomVocabMode(student) {
  return `
    <div class="study-stage">
      <div class="panel mb-16">
        <div class="panel-header">
          <h3 class="panel-title">＋ Özel Kelime Ekle</h3>
          <span class="tag-chip accent">Sahne Sunumu, 3D Kart & Tüm Oyunlara Eklenir</span>
        </div>
        <form id="vocabStudioAddForm" style="display:flex;flex-direction:column;gap:12px;">
          <div class="flex-row">
            <input class="text-input" name="emoji" value="⭐" style="width:72px;text-align:center;" aria-label="Emoji" />
            <input class="text-input" name="en" placeholder="İngilizce kelime / kalıp (ör. dictionary)" required style="flex:1 1 170px;" />
            <input class="text-input" name="tr" placeholder="Türkçe anlamı (ör. sözlük)" required style="flex:1 1 170px;" />
          </div>
          <div class="flex-row">
            <input class="text-input" name="pos" placeholder="Tür (isim / fiil / sıfat / kalıp)" style="flex:1 1 140px;" />
            <input class="text-input" name="syllables" placeholder="Heceleme (ör. dic-tion-ar-y)" style="flex:1 1 140px;" />
            <input class="text-input" name="chunk" placeholder="Kalıp (ör. look up in a dictionary)" style="flex:1 1 180px;" />
          </div>
          <input class="text-input" name="example" placeholder="Örnek İngilizce cümle (opsiyonel)" />
          <button type="submit" class="btn btn-primary">＋ Kelimeyi Ekle</button>
        </form>
      </div>

      <div class="panel">
        <h4 style="margin:0 0 12px;">Eklenen Özel Kelimeler (${student.customCards.length})</h4>
        ${
          student.customCards.length === 0
            ? `<div class="small muted">Henüz özel kelime eklenmedi. Yeni kelimeler ekleyip tüm modlarda çalışabilirsin.</div>`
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

/* ==================== EVENT BINDINGS ==================== */
export function bindVocabStudioEvents({
  container,
  band,
  student,
  store,
  soundEnabled,
  saveTeacherStore,
  getAllCardsForBand,
  filterByUnit,
  rebuildAll,
  notify,
  rerender,
}) {
  const allBandCards = getAllCardsForBand(band, student);
  const scoped = filterByUnit(allBandCards, student);
  const presentList = getFilteredPresentList(scoped, student);

  container.querySelectorAll('[data-vsub]').forEach((btn) => {
    btn.addEventListener('click', () => {
      vocabUi.subMode = btn.dataset.vsub;
      playSfx('click', soundEnabled);
      if (vocabUi.subMode === 'match') initMatchRound(scoped);
      else if (vocabUi.subMode === 'spell' && !vocabUi.spellDeck.length) rebuildVocabStudio(band, student, getAllCardsForBand, filterByUnit);
      else if (vocabUi.subMode === 'cloze' && !vocabUi.clozeDeck.length) rebuildVocabStudio(band, student, getAllCardsForBand, filterByUnit);
      else if (vocabUi.subMode === 'quiz' && !vocabUi.quizDeck.length) rebuildVocabStudio(band, student, getAllCardsForBand, filterByUnit);
      rerender(false);
    });
  });

  // Present: Spotlight & Gallery
  container.querySelectorAll('[data-vlayout]').forEach((btn) => {
    btn.addEventListener('click', () => {
      vocabUi.presentLayout = btn.dataset.vlayout;
      playSfx('click', soundEnabled);
      rerender(false);
    });
  });

  container.querySelectorAll('[data-vfilter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      vocabUi.filterStatus = btn.dataset.vfilter;
      vocabUi.spotlightIdx = 0;
      vocabUi.spotlightRevealedTr = !vocabUi.spotlightAskMode;
      rerender(false);
    });
  });

  container.querySelector('#toggleSpotAskModeBtn')?.addEventListener('click', () => {
    vocabUi.spotlightAskMode = !vocabUi.spotlightAskMode;
    vocabUi.spotlightRevealedTr = !vocabUi.spotlightAskMode;
    playSfx('click', soundEnabled);
    rerender(false);
  });

  container.querySelector('#vSpotRevealTrBtn')?.addEventListener('click', () => {
    if (!vocabUi.spotlightAskMode) return;
    vocabUi.spotlightRevealedTr = !vocabUi.spotlightRevealedTr;
    playSfx('flip', soundEnabled);
    rerender(false);
  });

  const stepSpotlight = (delta) => {
    if (!presentList.length) return;
    vocabUi.spotlightIdx = (vocabUi.spotlightIdx + delta + presentList.length) % presentList.length;
    vocabUi.spotlightRevealedTr = !vocabUi.spotlightAskMode;
    playSfx('click', soundEnabled);
    rerender(false);
  };

  container.querySelector('#vSpotPrevBtn')?.addEventListener('click', () => stepSpotlight(-1));
  container.querySelector('#vSpotNextBtn')?.addEventListener('click', () => stepSpotlight(1));

  container.querySelectorAll('[data-vspot-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      vocabUi.spotlightIdx = Number(btn.dataset.vspotJump) || 0;
      vocabUi.spotlightRevealedTr = !vocabUi.spotlightAskMode;
      playSfx('click', soundEnabled);
      rerender(false);
    });
  });

  container.querySelectorAll('[data-vgal-spot]').forEach((btn) => {
    btn.addEventListener('click', () => {
      vocabUi.presentLayout = 'spotlight';
      vocabUi.spotlightIdx = Number(btn.dataset.vgalSpot) || 0;
      vocabUi.spotlightRevealedTr = !vocabUi.spotlightAskMode;
      playSfx('flip', soundEnabled);
      rerender(false);
    });
  });

  const spotCard = container.querySelector('#vocabSpotlightCard');
  if (spotCard) {
    let startX = null;
    let startY = null;
    spotCard.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });
    spotCard.addEventListener('touchend', (e) => {
      if (startX === null || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      startX = null;
      startY = null;
      if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.4) stepSpotlight(dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  container.querySelector('#toggleHideTrBtn')?.addEventListener('click', () => {
    vocabUi.hideTr = !vocabUi.hideTr;
    vocabUi.peekIds.clear();
    rerender(false);
  });

  container.querySelector('#toggleHideEnBtn')?.addEventListener('click', () => {
    vocabUi.hideEn = !vocabUi.hideEn;
    vocabUi.peekIds.clear();
    rerender(false);
  });

  container.querySelectorAll('[data-vpeek]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!vocabUi.hideEn && !vocabUi.hideTr) return;
      const id = btn.dataset.vpeek;
      if (vocabUi.peekIds.has(id)) vocabUi.peekIds.delete(id);
      else vocabUi.peekIds.add(id);
      playSfx('flip', soundEnabled);
      rerender(false);
    });
  });

  container.querySelectorAll('[data-vmark-known]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.vmarkKnown;
      if (!student.knownCardIds.includes(id)) student.knownCardIds.push(id);
      student.retryCardIds = student.retryCardIds.filter((x) => x !== id);
      student.stars += 1;
      saveTeacherStore(store);
      playSfx('success', soundEnabled);
      notify('⭐ Öğrenildi! (+1 ⭐)', 'xp');
      if (btn.dataset.vspotAdvance && presentList.length > 1) {
        vocabUi.spotlightIdx = (vocabUi.spotlightIdx + 1) % presentList.length;
        vocabUi.spotlightRevealedTr = !vocabUi.spotlightAskMode;
      }
      rerender(false);
    });
  });

  container.querySelectorAll('[data-vmark-retry]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.vmarkRetry;
      if (!student.retryCardIds.includes(id)) student.retryCardIds.push(id);
      student.knownCardIds = student.knownCardIds.filter((x) => x !== id);
      saveTeacherStore(store);
      playSfx('click', soundEnabled);
      notify('🔁 Tekrar listesine eklendi.');
      if (btn.dataset.vspotAdvance && presentList.length > 1) {
        vocabUi.spotlightIdx = (vocabUi.spotlightIdx + 1) % presentList.length;
        vocabUi.spotlightRevealedTr = !vocabUi.spotlightAskMode;
      }
      rerender(false);
    });
  });

  // 3D Flip Cards
  container.querySelector('#vFlipRetryOnlyBtn')?.addEventListener('click', () => {
    vocabUi.flipRetryOnly = !vocabUi.flipRetryOnly;
    rebuildVocabStudio(band, student, getAllCardsForBand, filterByUnit);
    rerender(false);
  });
  container.querySelector('#vFlipShowAllBtn')?.addEventListener('click', () => {
    vocabUi.flipRetryOnly = false;
    rebuildVocabStudio(band, student, getAllCardsForBand, filterByUnit);
    rerender(false);
  });
  container.querySelector('#vFlipShuffleBtn')?.addEventListener('click', () => {
    vocabUi.flipDeck = shuffle(vocabUi.flipDeck);
    vocabUi.flipIdx = 0;
    vocabUi.flipFlipped = false;
    playSfx('click', soundEnabled);
    rerender(false);
  });
  const nextFlip = () => {
    if (!vocabUi.flipDeck.length) return;
    vocabUi.flipIdx = (vocabUi.flipIdx + 1) % vocabUi.flipDeck.length;
    vocabUi.flipFlipped = false;
    rerender(false);
  };
  container.querySelector('#vFlipNextBtn')?.addEventListener('click', nextFlip);
  const toggleFlip = () => {
    vocabUi.flipFlipped = !vocabUi.flipFlipped;
    playSfx('flip', soundEnabled);
    rerender(false);
  };
  container.querySelector('#vFlipCard')?.addEventListener('click', toggleFlip);
  container.querySelector('#vFlipToggleBtn')?.addEventListener('click', toggleFlip);
  container.querySelector('#vFlipMarkKnownBtn')?.addEventListener('click', () => {
    const card = vocabUi.flipDeck[vocabUi.flipIdx];
    if (!card) return;
    if (!student.knownCardIds.includes(card.id)) student.knownCardIds.push(card.id);
    student.retryCardIds = student.retryCardIds.filter((id) => id !== card.id);
    student.stars += 1;
    saveTeacherStore(store);
    playSfx('success', soundEnabled);
    notify(`⭐ “${card.en}” bilindi! (+1 ⭐)`, 'xp');
    if (vocabUi.flipRetryOnly) {
      rebuildVocabStudio(band, student, getAllCardsForBand, filterByUnit);
      rerender(false);
    } else nextFlip();
  });
  container.querySelector('#vFlipMarkRetryBtn')?.addEventListener('click', () => {
    const card = vocabUi.flipDeck[vocabUi.flipIdx];
    if (!card) return;
    if (!student.retryCardIds.includes(card.id)) student.retryCardIds.push(card.id);
    student.knownCardIds = student.knownCardIds.filter((id) => id !== card.id);
    saveTeacherStore(store);
    playSfx('click', soundEnabled);
    notify(`🔁 “${card.en}” tekrar listesine eklendi.`);
    nextFlip();
  });

  // 6-Pair Match Game
  const restartMatch = () => {
    initMatchRound(scoped);
    rerender(false);
  };
  container.querySelector('#vRestartMatchBtn')?.addEventListener('click', restartMatch);
  container.querySelector('#vPlayMatchAgainBtn')?.addEventListener('click', restartMatch);
  container.querySelectorAll('[data-vmtile]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.vmtile);
      const tile = vocabUi.matchTiles[idx];
      if (!tile || vocabUi.matchSolved.has(tile.pairId)) return;

      if (vocabUi.matchSelected === null) {
        vocabUi.matchSelected = idx;
        vocabUi.matchWrong = [];
        playSfx('click', soundEnabled);
        rerender(false);
        return;
      }
      if (vocabUi.matchSelected === idx) {
        vocabUi.matchSelected = null;
        rerender(false);
        return;
      }
      const prev = vocabUi.matchTiles[vocabUi.matchSelected];
      if (prev.pairId === tile.pairId && prev.side !== tile.side) {
        vocabUi.matchSolved.add(tile.pairId);
        vocabUi.matchSelected = null;
        vocabUi.matchWrong = [];
        playSfx('success', soundEnabled);
        if (vocabUi.matchSolved.size === vocabUi.matchTiles.length / 2) {
          vocabUi.matchDone = true;
          student.stars += 3;
          saveTeacherStore(store);
          playSfx('combo', soundEnabled);
          notify('🏆 Tüm çiftler eşleşti! +3 🌟', 'badge');
        }
        rerender(false);
      } else {
        vocabUi.matchWrong = [vocabUi.matchSelected, idx];
        vocabUi.matchSelected = null;
        playSfx('miss', soundEnabled);
        rerender(false);
        setTimeout(() => {
          vocabUi.matchWrong = [];
          if (vocabUi.subMode === 'match' && !vocabUi.matchDone) rerender(false);
        }, 420);
      }
    });
  });

  // Spelling Mode
  const curSpell = vocabUi.spellDeck[vocabUi.spellIdx];
  container.querySelectorAll('[data-vsp-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (vocabUi.spellStatus === 'right') return;
      const [item] = vocabUi.spellPool.splice(Number(btn.dataset.vspPick), 1);
      if (item) vocabUi.spellPlaced.push(item);
      vocabUi.spellTyped = vocabUi.spellPlaced.map((p) => p.ch).join('');
      vocabUi.spellStatus = null;
      playSfx('click', soundEnabled);
      rerender(false);
    });
  });
  container.querySelectorAll('[data-vsp-rem]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (vocabUi.spellStatus === 'right') return;
      const [item] = vocabUi.spellPlaced.splice(Number(btn.dataset.vspRem), 1);
      if (item) vocabUi.spellPool.push(item);
      vocabUi.spellTyped = vocabUi.spellPlaced.map((p) => p.ch).join('');
      vocabUi.spellStatus = null;
      playSfx('click', soundEnabled);
      rerender(false);
    });
  });
  container.querySelector('#vSpellInput')?.addEventListener('input', (e) => {
    vocabUi.spellTyped = e.target.value;
  });
  container.querySelector('#vSpellResetBtn')?.addEventListener('click', () => {
    setupSpellingCard(curSpell);
    rerender(false);
  });
  container.querySelector('#vSpellHintBtn')?.addEventListener('click', () => {
    if (!curSpell || vocabUi.spellStatus === 'right') return;
    const target = cleanLetters(curSpell.en);
    const nextPos = vocabUi.spellPlaced.length;
    if (nextPos >= target.length) return;
    const want = target[nextPos];
    const poolIdx = vocabUi.spellPool.findIndex((p) => p.ch === want);
    if (poolIdx >= 0) {
      const [item] = vocabUi.spellPool.splice(poolIdx, 1);
      vocabUi.spellPlaced.push(item);
      vocabUi.spellTyped = vocabUi.spellPlaced.map((p) => p.ch).join('');
      playSfx('click', soundEnabled);
      rerender(false);
    } else {
      notify('💡 Önce yanlış sıradaki harfi geri al.');
    }
  });
  container.querySelector('#vSpellTypeForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!curSpell || vocabUi.spellStatus === 'right') return;
    const inp = container.querySelector('#vSpellInput');
    const raw = (inp?.value || vocabUi.spellTyped || vocabUi.spellPlaced.map((p) => p.ch).join('')).trim();
    if (!raw) return;
    if (cleanLetters(raw) === cleanLetters(curSpell.en)) {
      vocabUi.spellStatus = 'right';
      if (!student.knownCardIds.includes(curSpell.id)) student.knownCardIds.push(curSpell.id);
      student.retryCardIds = student.retryCardIds.filter((id) => id !== curSpell.id);
      student.stars += 2;
      saveTeacherStore(store);
      playSfx('combo', soundEnabled);
      notify(`⭐ Kusursuz yazım: “${curSpell.en}” (+2 ⭐)`, 'xp');
    } else {
      vocabUi.spellStatus = 'wrong';
      if (!student.retryCardIds.includes(curSpell.id)) student.retryCardIds.push(curSpell.id);
      saveTeacherStore(store);
      playSfx('miss', soundEnabled);
    }
    rerender(false);
  });
  const nextSpell = () => {
    if (!vocabUi.spellDeck.length) return;
    vocabUi.spellIdx = (vocabUi.spellIdx + 1) % vocabUi.spellDeck.length;
    setupSpellingCard(vocabUi.spellDeck[vocabUi.spellIdx]);
    rerender(false);
  };
  container.querySelector('#vSpellNextBtn')?.addEventListener('click', nextSpell);
  container.querySelector('#vSpellNextSkip')?.addEventListener('click', nextSpell);

  // Cloze Mode
  const curCloze = vocabUi.clozeDeck[vocabUi.clozeIdx];
  container.querySelectorAll('[data-vcloze-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!curCloze || vocabUi.clozePicked !== null) return;
      vocabUi.clozePicked = btn.dataset.vclozeOpt;
      if (vocabUi.clozePicked === curCloze.en) {
        if (!student.knownCardIds.includes(curCloze.id)) student.knownCardIds.push(curCloze.id);
        student.retryCardIds = student.retryCardIds.filter((id) => id !== curCloze.id);
        student.stars += 1;
        saveTeacherStore(store);
        playSfx('success', soundEnabled);
        notify('⭐ Doğru bağlam! (+1 ⭐)', 'xp');
      } else {
        if (!student.retryCardIds.includes(curCloze.id)) student.retryCardIds.push(curCloze.id);
        saveTeacherStore(store);
        playSfx('miss', soundEnabled);
      }
      rerender(false);
    });
  });
  const nextCloze = () => {
    if (!vocabUi.clozeDeck.length) return;
    vocabUi.clozeIdx = (vocabUi.clozeIdx + 1) % vocabUi.clozeDeck.length;
    setupClozeCard(vocabUi.clozeDeck[vocabUi.clozeIdx], allBandCards);
    rerender(false);
  };
  container.querySelector('#vClozeNextBtn')?.addEventListener('click', nextCloze);
  container.querySelector('#vClozeSkipBtn')?.addEventListener('click', nextCloze);

  // Rapid Quiz Mode
  const curQuiz = vocabUi.quizDeck[vocabUi.quizIdx];
  container.querySelectorAll('[data-vqdir]').forEach((btn) => {
    btn.addEventListener('click', () => {
      vocabUi.quizDir = btn.dataset.vqdir;
      setupQuizCard(curQuiz, allBandCards);
      rerender(false);
    });
  });
  container.querySelectorAll('[data-vquiz-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!curQuiz || vocabUi.quizPicked !== null) return;
      const correctAns = vocabUi.quizDir === 'en-tr' ? curQuiz.tr : curQuiz.en;
      vocabUi.quizPicked = btn.dataset.vquizOpt;
      if (vocabUi.quizPicked === correctAns) {
        vocabUi.quizCombo += 1;
        const stars = vocabUi.quizCombo >= 3 ? 2 : 1;
        if (!student.knownCardIds.includes(curQuiz.id)) student.knownCardIds.push(curQuiz.id);
        student.retryCardIds = student.retryCardIds.filter((id) => id !== curQuiz.id);
        student.stars += stars;
        saveTeacherStore(store);
        playSfx(stars >= 2 ? 'combo' : 'success', soundEnabled);
        notify(`⭐ Doğru! (+${stars} ⭐)`, 'xp');
      } else {
        vocabUi.quizCombo = 0;
        if (!student.retryCardIds.includes(curQuiz.id)) student.retryCardIds.push(curQuiz.id);
        saveTeacherStore(store);
        playSfx('miss', soundEnabled);
      }
      rerender(false);
    });
  });
  const nextQuiz = () => {
    if (!vocabUi.quizDeck.length) return;
    vocabUi.quizIdx = (vocabUi.quizIdx + 1) % vocabUi.quizDeck.length;
    setupQuizCard(vocabUi.quizDeck[vocabUi.quizIdx], allBandCards);
    rerender(false);
  };
  container.querySelector('#vQuizNextBtn')?.addEventListener('click', nextQuiz);
  container.querySelector('#vQuizSkipBtn')?.addEventListener('click', nextQuiz);

  // Custom Word Form & Delete
  container.querySelector('#vocabStudioAddForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const card = {
      id: `tcard-${Date.now()}`,
      bandId: band.id,
      unitId: student.unitId !== 'ALL' ? student.unitId : 'custom',
      emoji: String(fd.get('emoji') || '⭐').trim() || '⭐',
      en: String(fd.get('en')).trim(),
      tr: String(fd.get('tr')).trim(),
      pos: String(fd.get('pos') || 'kelime').trim(),
      syllables: String(fd.get('syllables') || '').trim(),
      chunk: String(fd.get('chunk') || '').trim(),
      example: String(fd.get('example') || '').trim(),
    };
    student.customCards.unshift(card);
    saveTeacherStore(store);
    playSfx('success', soundEnabled);
    notify(`✓ “${card.en}” eklendi!`, 'xp');
    rebuildAll();
    rerender(false);
  });

  container.querySelectorAll('[data-del-tcard]').forEach((btn) => {
    btn.addEventListener('click', () => {
      student.customCards = student.customCards.filter((c) => c.id !== btn.dataset.delTcard);
      saveTeacherStore(store);
      rebuildAll();
      rerender(false);
    });
  });
}

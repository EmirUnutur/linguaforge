/**
 * Sentence Flashcard & TR -> EN Translation Studio
 * 3 Modes:
 *   1) 'translate' — Active TR -> EN typed translation with smart diff, alternatives & 3-tier hints
 *   2) 'builder'   — Interactive Word-Tile Sentence Builder (ideal for C1 inversion/cleft syntax)
 *   3) 'flashcard' — Tactile 3D flip card with SM-2 spaced repetition & UK/US audio
 */
import { sortDeckBySRS, previewIntervals, isCardDue } from '../engine/srs.js';
import { evaluateTranslation } from '../engine/evaluator.js';
import { playSfx } from '../engine/audio.js';
import { PARAPHRASE_DATA } from '../data/paraphrase.js';
import { esc, shuffle, levelBadge, renderDiffTokensHtml, maskSentenceHint } from '../engine/ui.js';

const uiState = {
  mode: 'translate', // 'translate' | 'paraphrase' | 'builder' | 'flashcard'
  topicFilter: 'ALL',
  dueOnly: false,
  reverseDir: false, // false = TR -> EN (default), true = EN -> TR (flashcard only)
  deck: [],
  idx: 0,
  combo: 0,
  flipped: false,
  hintLevel: 0,
  lastEval: null,
  userInput: '',
  // Tile builder state
  tilePool: [],
  tilePlaced: [],
  tileChecked: null,
  // Paraphrase state
  paraDeck: [],
  paraIdx: 0,
  paraInput: '',
  paraEval: null,
};

function tokenizeForBuilder(sentence) {
  // Split into clean word/chunk tiles keeping punctuation attached gracefully
  return sentence.trim().split(/\s+/);
}

function resetCardTransient(card) {
  uiState.flipped = false;
  uiState.hintLevel = 0;
  uiState.lastEval = null;
  uiState.userInput = '';
  uiState.tileChecked = null;
  if (card) {
    const tokens = tokenizeForBuilder(card.en);
    uiState.tilePool = shuffle(tokens.map((text, i) => ({ id: `${card.id}-t-${i}`, text })));
    uiState.tilePlaced = [];
  } else {
    uiState.tilePool = [];
    uiState.tilePlaced = [];
  }
}

export function renderSentencesView(container, ctx, { rebuildDeck = true } = {}) {
  const { state, allSentences, grantXp, rateSrsCard, notify } = ctx;
  const levelFilter = state.settings.levelFilter;

  const topics = ['ALL', ...new Set(allSentences.map((s) => s.topic))];

  if (rebuildDeck) {
    let filtered = allSentences.filter((s) => {
      if (levelFilter !== 'ALL' && s.level !== levelFilter) return false;
      if (uiState.topicFilter !== 'ALL' && s.topic !== uiState.topicFilter) return false;
      if (uiState.dueOnly && !isCardDue(state.srs[s.id])) return false;
      return true;
    });
    uiState.deck = sortDeckBySRS(filtered, state.srs);
    uiState.idx = 0;
    resetCardTransient(uiState.deck[0]);

    uiState.paraDeck = PARAPHRASE_DATA.filter((p) => levelFilter === 'ALL' || p.level === levelFilter);
    uiState.paraIdx = 0;
    uiState.paraInput = '';
    uiState.paraEval = null;
  }

  const total = uiState.deck.length;
  const card = uiState.deck[uiState.idx] || null;
  const progressPct = total ? Math.round(((uiState.idx + 1) / total) * 100) : 0;

  const toolbarHtml = `
    <div class="mode-toolbar">
      <div class="mode-tabs" role="tablist">
        <button class="mode-tab ${uiState.mode === 'translate' ? 'active' : ''}" data-mode="translate">✍️ Yazarak Çevir</button>
        <button class="mode-tab ${uiState.mode === 'paraphrase' ? 'active' : ''}" data-mode="paraphrase">✨ C1 Dönüştür</button>
        <button class="mode-tab ${uiState.mode === 'builder' ? 'active' : ''}" data-mode="builder">🧩 Cümle Kur</button>
        <button class="mode-tab ${uiState.mode === 'flashcard' ? 'active' : ''}" data-mode="flashcard">🃏 3D Flashcard</button>
      </div>

      ${
        uiState.mode === 'paraphrase'
          ? `<span class="small muted">Cambridge CAE · Verilen kalıpla cümleyi üst seviyeye yükselt</span>`
          : `
      <div class="filter-group">
        <select class="select-input" id="sentTopicFilter" aria-label="Konu filtresi">
          ${topics
            .map((t) => `<option value="${esc(t)}" ${uiState.topicFilter === t ? 'selected' : ''}>${t === 'ALL' ? 'Tüm Konular' : esc(t)}</option>`)
            .join('')}
        </select>
        <button class="pill-btn ${uiState.dueOnly ? 'btn-soft' : ''}" id="toggleDueOnly">
          ${uiState.dueOnly ? '✓ Sadece Tekrarlar' : '⏱ Sadece Tekrar Bekleyenler'}
        </button>
        ${
          uiState.mode === 'flashcard'
            ? `<button class="pill-btn" id="toggleDirBtn">${uiState.reverseDir ? '🇬🇧 EN → 🇹🇷 TR' : '🇹🇷 TR → 🇬🇧 EN'}</button>`
            : ''
        }
      </div>`
      }
    </div>
  `;

  if (uiState.mode === 'paraphrase') {
    const pCard = uiState.paraDeck[uiState.paraIdx] || null;
    if (!pCard) {
      container.innerHTML = `${toolbarHtml}<div class="panel study-stage">Bu seviyede dönüştürme sorusu yok.</div>`;
      bindToolbarEvents(container, ctx);
      return;
    }
    const pPct = Math.round(((uiState.paraIdx + 1) / uiState.paraDeck.length) * 100);
    container.innerHTML = `
      ${toolbarHtml}
      <div class="study-stage">
        <div class="session-bar">
          <span class="small muted" style="font-weight:700;">Dönüştürme ${uiState.paraIdx + 1} / ${uiState.paraDeck.length}</span>
          <div class="session-progress-track"><div class="session-progress-fill" style="width:${pPct}%"></div></div>
          ${uiState.combo >= 2 ? `<span class="combo-pill">🔥 ${uiState.combo}x</span>` : ''}
          <button class="btn btn-secondary btn-sm" id="paraSkipBtn">Atla →</button>
        </div>
        ${renderParaphraseMode(pCard)}
      </div>
    `;
    bindToolbarEvents(container, ctx);
    bindParaphraseEvents(container, ctx, pCard);
    return;
  }

  if (!card) {
    container.innerHTML = `
      ${toolbarHtml}
      <div class="panel study-stage" style="text-align:center;padding:48px 24px;">
        <div style="font-size:2.4rem;margin-bottom:10px;">🎉</div>
        <h3 style="margin:0 0 8px;">Bu filtrede bekleyen cümle kartı yok!</h3>
        <p class="muted">Tüm tekrarlarını bitirdin ya da seçili filtre dar. Filtreyi sıfırlayıp yeni cümlelerle devam edebilirsin.</p>
        <button class="btn btn-primary mt-12" id="resetSentFilters">Tüm Cümleleri Göster</button>
      </div>
    `;
    bindToolbarEvents(container, ctx);
    container.querySelector('#resetSentFilters')?.addEventListener('click', () => {
      uiState.dueOnly = false;
      uiState.topicFilter = 'ALL';
      renderSentencesView(container, ctx, { rebuildDeck: true });
    });
    return;
  }

  const sessionBarHtml = `
    <div class="session-bar">
      <span class="small muted" style="font-weight:700;">Cümle ${uiState.idx + 1} / ${total}</span>
      <div class="session-progress-track">
        <div class="session-progress-fill" style="width:${progressPct}%"></div>
      </div>
      ${uiState.combo >= 2 ? `<span class="combo-pill">🔥 ${uiState.combo}x Kombo</span>` : ''}
      <div class="flex-row">
        <button class="btn btn-secondary btn-sm" id="shuffleSentBtn" title="Cümle destesini karıştır">🔀 Karıştır</button>
        <button class="btn btn-secondary btn-sm" id="skipSentBtn" title="Sonraki cümleye geç">Atla →</button>
      </div>
    </div>
  `;

  let bodyHtml = '';

  if (uiState.mode === 'translate') {
    bodyHtml = renderTranslateMode(card, state);
  } else if (uiState.mode === 'builder') {
    bodyHtml = renderBuilderMode(card);
  } else {
    bodyHtml = renderFlashcardMode(card, state);
  }

  container.innerHTML = `
    ${toolbarHtml}
    <div class="study-stage">
      ${sessionBarHtml}
      ${bodyHtml}
    </div>
  `;

  bindToolbarEvents(container, ctx);
  bindStageEvents(container, ctx, card);
}

function renderTranslateMode(card, state) {
  const intervals = previewIntervals(state.srs[card.id]);
  let hintHtml = '';
  if (uiState.hintLevel >= 1) {
    hintHtml += `<div class="hint-box"><strong>İpucu 1 (Yapı & Kelimeler):</strong> ${esc(card.grammarTag)} · Anahtar kelimeler: <em>${card.keyVocab.map(esc).join(', ')}</em></div>`;
  }
  if (uiState.hintLevel >= 2) {
    hintHtml += `<div class="hint-box"><strong>İpucu 2 (Baş Harfler):</strong> <span style="font-family:var(--font-mono);">${esc(maskSentenceHint(card.en))}</span></div>`;
  }

  let evalHtml = '';
  if (uiState.lastEval) {
    const ev = uiState.lastEval;
    const icon = ev.tier === 'perfect' ? '✅' : ev.tier === 'close' ? '🟡' : '💡';
    evalHtml = `
      <div class="diff-result-panel ${ev.tier}">
        <div class="diff-header">
          <div><strong>${icon} ${esc(ev.feedback)}</strong></div>
          <span class="diff-score-badge">%${ev.score} Eşleşme</span>
        </div>

        <div class="small muted" style="font-weight:700;">Kelime Bazlı Karşılaştırma:</div>
        <div class="diff-tokens">${renderDiffTokensHtml(ev.diff)}</div>

        <div style="background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-sm);padding:14px 16px;margin-top:10px;">
          <div class="flex-between" style="margin-bottom:6px;">
            <span class="small muted" style="font-weight:700;">DOĞAL İNGİLİZCE KARŞILIK</span>
          </div>
          <div style="font-family:var(--font-serif);font-size:1.25rem;font-weight:600;">${esc(card.en)}</div>
          ${
            card.alternatives && card.alternatives.length
              ? `<div class="small muted mt-12" style="margin-top:8px;"><strong>Kabul edilen alternatifler:</strong> ${card.alternatives.map((a) => `“${esc(a)}”`).join(' · ')}</div>`
              : ''
          }
        </div>

        <div class="grammar-insight">
          <strong>Gramer & Kullanım Notu (${esc(card.grammarTag)}):</strong> ${esc(card.grammarNote)}
          ${card.turkishTrap ? `<div class="trap-callout"><strong>⚠️ Türkçe Tuzağı:</strong> ${esc(card.turkishTrap)}</div>` : ''}
        </div>

        <div class="mt-18">
          <div class="small muted" style="font-weight:700;margin-bottom:6px;">Bu cümleyi ne zaman tekrar görmek istersin? (SM-2 Aralıklı Tekrar)</div>
          <div class="srs-rating-grid">
            ${intervals
              .map(
                (it) => `
              <button class="srs-btn" data-srs-q="${it.quality}" data-q="${it.quality}">
                <span class="srs-label">${it.label}</span>
                <span class="srs-interval">${it.intervalText}</span>
              </button>
            `
              )
              .join('')}
          </div>
        </div>
      </div>
    `;
  }

  return `
    <div class="translation-card">
      <div class="card-meta-row">
        <div class="card-meta-left">
          ${levelBadge(card.level)}
          <span class="tag-chip">${esc(card.topic)}</span>
          <span class="tag-chip accent">${esc(card.grammarTag)}</span>
        </div>
        <span class="small muted">${esc(card.source || 'CEFR')}</span>
      </div>

      <div class="prompt-sentence-box">
        <div class="card-direction-label">🇹🇷 TÜRKÇE CÜMLEYİ İNGİLİZCEYE ÇEVİR</div>
        <p class="prompt-sentence">${esc(card.tr)}</p>
        ${hintHtml}
      </div>

      <form id="translateForm">
        <textarea
          class="textarea-input"
          id="translateInput"
          placeholder="İngilizce çevirini buraya yaz... (Enter: Kontrol Et · Shift+Enter: Yeni satır)"
          ${uiState.lastEval ? 'disabled' : ''}
        >${esc(uiState.userInput)}</textarea>

        <div class="flex-between mt-12">
          <div class="flex-row">
            ${
              !uiState.lastEval
                ? `
              <button type="button" class="btn btn-secondary btn-sm" id="hintBtn">
                💡 İpucu (${uiState.hintLevel}/2)
              </button>
              <button type="button" class="btn btn-secondary btn-sm" id="revealAnsBtn">
                👁 Cevabı Gör
              </button>
            `
                : `
              <button type="button" class="btn btn-secondary btn-sm" id="retrySameBtn">
                ↻ Tekrar Yaz
              </button>
            `
            }
          </div>
          ${
            !uiState.lastEval
              ? `<button type="submit" class="btn btn-primary">Çeviriyi Kontrol Et <span class="kbd" style="margin-left:4px;background:rgba(255,255,255,0.2);color:inherit;border:none;">↵</span></button>`
              : `<button type="button" class="btn btn-primary" id="quickNextSentBtn">Sonraki Cümle →</button>`
          }
        </div>
      </form>

      ${evalHtml}
    </div>
  `;
}

function renderBuilderMode(card) {
  const ev = uiState.tileChecked;
  return `
    <div class="translation-card">
      <div class="card-meta-row">
        <div class="card-meta-left">
          ${levelBadge(card.level)}
          <span class="tag-chip">${esc(card.topic)}</span>
          <span class="tag-chip accent">${esc(card.grammarTag)}</span>
        </div>
        <span class="small muted">Kelimelere tıklayarak doğru İngilizce dizilimi kur</span>
      </div>

      <div class="prompt-sentence-box">
        <div class="card-direction-label">🇹🇷 ANLAM</div>
        <p class="prompt-sentence">${esc(card.tr)}</p>
      </div>

      <div class="small muted" style="font-weight:700;margin-bottom:6px;">Senin Kurduğun Cümle:</div>
      <div class="tile-dropzone" id="tileDropzone">
        ${
          uiState.tilePlaced.length
            ? uiState.tilePlaced
                .map((t, i) => `<button type="button" class="word-tile placed" data-remove-tile="${i}">${esc(t.text)}</button>`)
                .join('')
            : '<span class="muted small">Aşağıdaki kelime bloklarına sırayla tıkla...</span>'
        }
      </div>

      <div class="tile-bank" id="tileBank">
        ${uiState.tilePool
          .map((t, i) => `<button type="button" class="word-tile" data-pick-tile="${i}">${esc(t.text)}</button>`)
          .join('')}
      </div>

      <div class="flex-between mt-18">
        <button type="button" class="btn btn-secondary btn-sm" id="clearTilesBtn">↺ Sıfırla</button>
        <div class="flex-row">
          ${
            !ev
              ? `<button type="button" class="btn btn-primary" id="checkTilesBtn" ${uiState.tilePlaced.length === 0 ? 'disabled' : ''}>Dizilimi Kontrol Et</button>`
              : `<button type="button" class="btn btn-primary" id="nextBuilderBtn">Sonraki Cümle →</button>`
          }
        </div>
      </div>

      ${
        ev
          ? `
        <div class="diff-result-panel ${ev.tier}">
          <div class="diff-header">
            <strong>${ev.score >= 90 ? '✅ Harika söz dizimi!' : '💡 Doğru dizilimi incele:'}</strong>
            <span class="diff-score-badge">%${ev.score}</span>
          </div>
          <div class="flex-between" style="margin-top:8px;">
            <div style="font-family:var(--font-serif);font-size:1.2rem;font-weight:600;">${esc(card.en)}</div>
          </div>
          <div class="grammar-insight">${esc(card.grammarNote)}</div>
        </div>
      `
          : ''
      }
    </div>
  `;
}

function renderFlashcardMode(card, state) {
  const intervals = previewIntervals(state.srs[card.id]);
  const frontIsEn = uiState.reverseDir;

  return `
    <div class="flip-scene dynamic">
      <div class="flip-card ${uiState.flipped ? 'is-flipped' : ''}" id="sentFlipCard">
        <!-- FRONT -->
        <div class="flip-face front">
          <div class="card-meta-row">
            <div class="card-meta-left">
              ${levelBadge(card.level)}
              <span class="tag-chip">${esc(card.topic)}</span>
              <span class="tag-chip accent">${esc(card.grammarTag)}</span>
            </div>
            <span class="small muted">${esc(card.source || 'CEFR')}</span>
          </div>

          <div class="card-center-body">
            <div class="card-direction-label">${frontIsEn ? '🇬🇧 İNGİLİZCE → TÜRKÇE DÜŞÜN' : '🇹🇷 TÜRKÇE → İNGİLİZCE KUR'}</div>
            <p class="card-main-text">${esc(frontIsEn ? card.en : card.tr)}</p>
            <div class="card-sub-text">
              <span class="muted small">Anahtar odak: </span>
              ${card.keyVocab.map((k) => `<span class="collocation-pill">${esc(k)}</span>`).join(' ')}
            </div>
          </div>

          <div class="card-footer-hint">
            <span>Kartı çevirmek için tıkla veya <span class="kbd">Space</span> tuşuna bas</span>
            <span>SM-2 Akıllı Tekrar</span>
          </div>
        </div>

        <!-- BACK -->
        <div class="flip-face back">
          <div class="card-meta-row">
            <div class="card-meta-left">
              ${levelBadge(card.level)}
              <span class="tag-chip accent">${esc(card.grammarTag)}</span>
            </div>
            <span class="small muted">${esc(card.source || 'CEFR')}</span>
          </div>

          <div class="card-center-body" style="text-align:left;padding:16px 0;">
            <div class="card-direction-label">${frontIsEn ? '🇹🇷 TÜRKÇE KARŞILIK' : '🇬🇧 DOĞAL İNGİLİZCE'}</div>
            <p class="card-main-text" style="font-size:1.45rem;margin-bottom:10px;">${esc(frontIsEn ? card.tr : card.en)}</p>
            ${
              !frontIsEn && card.alternatives?.length
                ? `<div class="small muted" style="margin-bottom:10px;"><strong>Alternatif:</strong> ${esc(card.alternatives[0])}</div>`
                : ''
            }
            <div class="grammar-insight">
              <strong>Gramer Notu:</strong> ${esc(card.grammarNote)}
              ${card.turkishTrap ? `<div class="trap-callout"><strong>⚠️ Türkçe Tuzağı:</strong> ${esc(card.turkishTrap)}</div>` : ''}
            </div>
          </div>

          <div class="card-footer-hint">
            <span>Zorluk puanla: <span class="kbd">1</span> Tekrar · <span class="kbd">2</span> Zor · <span class="kbd">3</span> İyi · <span class="kbd">4</span> Kolay</span>
          </div>
        </div>
      </div>
    </div>

    ${
      uiState.flipped
        ? `
      <div class="srs-rating-grid">
        ${intervals
          .map(
            (it) => `
          <button class="srs-btn" data-srs-q="${it.quality}" data-q="${it.quality}">
            <span class="srs-label">${it.label}</span>
            <span class="srs-interval">${it.intervalText} · [${it.quality}]</span>
          </button>
        `
          )
          .join('')}
      </div>
    `
        : `
      <div style="text-align:center;">
        <button class="btn btn-primary" id="flipSentBtn">Kartı Çevir <span class="kbd" style="margin-left:5px;background:rgba(255,255,255,0.2);color:inherit;border:none;">Space</span></button>
      </div>
    `
    }
  `;
}

function bindToolbarEvents(container, ctx) {
  container.querySelectorAll('[data-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      uiState.mode = btn.dataset.mode;
      resetCardTransient(uiState.deck[uiState.idx]);
      renderSentencesView(container, ctx, { rebuildDeck: false });
    });
  });

  container.querySelector('#sentTopicFilter')?.addEventListener('change', (e) => {
    uiState.topicFilter = e.target.value;
    renderSentencesView(container, ctx, { rebuildDeck: true });
  });

  container.querySelector('#toggleDueOnly')?.addEventListener('click', () => {
    uiState.dueOnly = !uiState.dueOnly;
    renderSentencesView(container, ctx, { rebuildDeck: true });
  });

  container.querySelector('#toggleDirBtn')?.addEventListener('click', () => {
    uiState.reverseDir = !uiState.reverseDir;
    uiState.flipped = false;
    renderSentencesView(container, ctx, { rebuildDeck: false });
  });
}

function advanceCard(container, ctx) {
  if (uiState.idx + 1 < uiState.deck.length) {
    uiState.idx += 1;
  } else {
    uiState.idx = 0;
    ctx.notify('🎉 Destenin sonuna geldin! Baştan devam ediliyor.', 'badge');
  }
  resetCardTransient(uiState.deck[uiState.idx]);
  renderSentencesView(container, ctx, { rebuildDeck: false });
}

function bindStageEvents(container, ctx, card) {
  const { state, grantXp, rateSrsCard } = ctx;

  container.querySelector('#skipSentBtn')?.addEventListener('click', () => advanceCard(container, ctx));
  container.querySelector('#shuffleSentBtn')?.addEventListener('click', () => {
    uiState.deck = shuffle(uiState.deck);
    uiState.idx = 0;
    resetCardTransient(uiState.deck[0]);
    playSfx('click', state.settings.sound);
    ctx.notify(`🔀 ${uiState.deck.length} cümle karıştırıldı!`);
    renderSentencesView(container, ctx, { rebuildDeck: false });
  });

  // Translate mode bindings
  const form = container.querySelector('#translateForm');
  const input = container.querySelector('#translateInput');
  if (input && !uiState.lastEval) {
    setTimeout(() => input.focus(), 10);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        form.requestSubmit();
      }
    });
  }

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (uiState.lastEval) return;
    uiState.userInput = input.value;
    const ev = evaluateTranslation(uiState.userInput, card.en, card.alternatives);
    uiState.lastEval = ev;

    if (ev.score >= 85) {
      uiState.combo += 1;
      const bonus = uiState.combo >= 3 ? 10 : 0;
      const hintPenalty = uiState.hintLevel * 3;
      const earned = Math.max(10, (card.level === 'C1' ? 28 : card.level === 'B2' ? 22 : 18) + bonus - hintPenalty);
      playSfx(uiState.combo >= 3 ? 'combo' : 'success', state.settings.sound);
      grantXp(earned, { statKey: 'sentencesTranslated', questKey: 'sentences', combo: uiState.combo });
    } else if (ev.score >= 65) {
      playSfx('success', state.settings.sound);
      grantXp(10, { statKey: 'sentencesTranslated', questKey: 'sentences', combo: uiState.combo });
    } else {
      uiState.combo = 0;
      playSfx('miss', state.settings.sound);
      ctx.logMistake({
        itemId: card.id,
        kind: '✍️ Cümle Çeviri',
        level: card.level,
        prompt: card.tr,
        userAttempt: uiState.userInput,
        correct: card.en,
        rule: `${card.grammarTag}: ${card.grammarNote}`,
      });
    }

    renderSentencesView(container, ctx, { rebuildDeck: false });
  });

  container.querySelector('#hintBtn')?.addEventListener('click', () => {
    uiState.userInput = input ? input.value : uiState.userInput;
    uiState.hintLevel = Math.min(2, uiState.hintLevel + 1);
    playSfx('click', state.settings.sound);
    renderSentencesView(container, ctx, { rebuildDeck: false });
  });

  container.querySelector('#revealAnsBtn')?.addEventListener('click', () => {
    uiState.userInput = input ? input.value : '';
    uiState.combo = 0;
    uiState.lastEval = {
      score: 0,
      tier: 'miss',
      bestTarget: card.en,
      diff: evaluateTranslation('', card.en).diff,
      feedback: 'Doğru yapıyı inceleyip "Tekrar Yaz" ile pratiğe geçebilirsin.',
    };
    playSfx('flip', state.settings.sound);
    renderSentencesView(container, ctx, { rebuildDeck: false });
  });

  container.querySelector('#retrySameBtn')?.addEventListener('click', () => {
    uiState.lastEval = null;
    uiState.userInput = '';
    renderSentencesView(container, ctx, { rebuildDeck: false });
  });

  container.querySelector('#quickNextSentBtn')?.addEventListener('click', () => {
    const autoQ = uiState.lastEval && uiState.lastEval.score >= 90 ? 3 : 2;
    rateSrsCard(card.id, autoQ);
    advanceCard(container, ctx);
  });

  // Builder mode bindings
  container.querySelectorAll('[data-pick-tile]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (uiState.tileChecked) return;
      const idx = Number(btn.dataset.pickTile);
      const [item] = uiState.tilePool.splice(idx, 1);
      if (item) uiState.tilePlaced.push(item);
      playSfx('click', state.settings.sound);
      renderSentencesView(container, ctx, { rebuildDeck: false });
    });
  });

  container.querySelectorAll('[data-remove-tile]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (uiState.tileChecked) return;
      const idx = Number(btn.dataset.removeTile);
      const [item] = uiState.tilePlaced.splice(idx, 1);
      if (item) uiState.tilePool.push(item);
      playSfx('click', state.settings.sound);
      renderSentencesView(container, ctx, { rebuildDeck: false });
    });
  });

  container.querySelector('#clearTilesBtn')?.addEventListener('click', () => {
    resetCardTransient(card);
    renderSentencesView(container, ctx, { rebuildDeck: false });
  });

  container.querySelector('#checkTilesBtn')?.addEventListener('click', () => {
    const built = uiState.tilePlaced.map((t) => t.text).join(' ');
    const ev = evaluateTranslation(built, card.en, card.alternatives);
    uiState.tileChecked = ev;
    if (ev.score >= 90) {
      uiState.combo += 1;
      playSfx(uiState.combo >= 3 ? 'combo' : 'success', state.settings.sound);
      grantXp(20, { statKey: 'sentencesTranslated', questKey: 'sentences', combo: uiState.combo });
      rateSrsCard(card.id, 3);
    } else {
      uiState.combo = 0;
      playSfx('miss', state.settings.sound);
      rateSrsCard(card.id, 1);
    }
    renderSentencesView(container, ctx, { rebuildDeck: false });
  });

  container.querySelector('#nextBuilderBtn')?.addEventListener('click', () => advanceCard(container, ctx));

  // Flashcard mode bindings
  const flipCard = container.querySelector('#sentFlipCard');
  flipCard?.addEventListener('click', () => {
    uiState.flipped = !uiState.flipped;
    playSfx('flip', state.settings.sound);
    renderSentencesView(container, ctx, { rebuildDeck: false });
  });

  container.querySelector('#flipSentBtn')?.addEventListener('click', () => {
    uiState.flipped = true;
    playSfx('flip', state.settings.sound);
    renderSentencesView(container, ctx, { rebuildDeck: false });
  });

  // SM-2 rating buttons (shared between translate & flashcard)
  container.querySelectorAll('[data-srs-q]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const q = Number(btn.dataset.srsQ);
      rateSrsCard(card.id, q);
      if (uiState.mode === 'flashcard') {
        if (q >= 3) {
          uiState.combo += 1;
          playSfx(uiState.combo >= 3 ? 'combo' : 'success', state.settings.sound);
          grantXp(q === 4 ? 16 : 12, { statKey: 'sentencesTranslated', questKey: 'sentences', combo: uiState.combo });
        } else {
          uiState.combo = 0;
          playSfx('click', state.settings.sound);
          grantXp(4);
        }
      }
      advanceCard(container, ctx);
    });
  });
}

export function handleSentenceShortcut(e, container, ctx) {
  if (uiState.mode !== 'flashcard') return false;
  const card = uiState.deck[uiState.idx];
  if (!card) return false;
  if (e.code === 'Space') {
    e.preventDefault();
    uiState.flipped = !uiState.flipped;
    playSfx('flip', ctx.state.settings.sound);
    renderSentencesView(container, ctx, { rebuildDeck: false });
    return true;
  }
  if (uiState.flipped && ['1', '2', '3', '4'].includes(e.key)) {
    e.preventDefault();
    const btn = container.querySelector(`[data-srs-q="${e.key}"]`);
    btn?.click();
    return true;
  }
  return false;
}

function renderParaphraseMode(pCard) {
  const ev = uiState.paraEval;
  return `
    <div class="translation-card">
      <div class="card-meta-row">
        <div class="card-meta-left">
          ${levelBadge(pCard.level)}
          <span class="tag-chip accent">✨ Üslup Yükseltme · Key Word Transformation</span>
        </div>
        <span class="combo-pill">Anahtar: ${esc(pCard.cue)}</span>
      </div>

      <div class="prompt-sentence-box">
        <div class="card-direction-label">MEVCUT CÜMLEYİ “${esc(pCard.cue)}” KULLANARAK DAHA DOĞAL / ÜST SEVİYE YENİDEN YAZ</div>
        <p class="prompt-sentence" style="margin-bottom:8px;">“${esc(pCard.baseEn)}”</p>
        <div class="small muted">🇹🇷 ${esc(pCard.baseTr)}</div>
      </div>

      <form id="paraForm">
        <textarea
          class="textarea-input"
          id="paraInput"
          placeholder="“${esc(pCard.cue)}” ifadesini kullanarak cümleyi yeniden yaz..."
          ${ev ? 'disabled' : ''}
        >${esc(uiState.paraInput)}</textarea>

        <div class="flex-between mt-12">
          ${
            !ev
              ? `<button type="button" class="btn btn-secondary btn-sm" id="paraRevealBtn">👁 Örnek Dönüşümü Gör</button>
                 <button type="submit" class="btn btn-primary">Dönüşümü Kontrol Et</button>`
              : `<button type="button" class="btn btn-secondary btn-sm" id="paraRetryBtn">↻ Tekrar Yaz</button>
                 <button type="button" class="btn btn-primary" id="paraNextBtn">Sonraki Dönüştürme →</button>`
          }
        </div>
      </form>

      ${
        ev
          ? `
        <div class="diff-result-panel ${ev.tier}">
          <div class="diff-header">
            <strong>${ev.score >= 88 ? '✅ Şahane C1/B2 dönüşümü!' : '💡 Doğal dönüşümü incele:'}</strong>
            <span class="diff-score-badge">%${ev.score}</span>
          </div>
          <div class="diff-tokens">${renderDiffTokensHtml(ev.diff)}</div>
          <div style="font-family:var(--font-serif);font-size:1.2rem;font-weight:700;margin:8px 0;">${esc(pCard.targetEn)}</div>
          <div class="grammar-insight"><strong>✨ Neden Daha Güçlü?</strong> ${esc(pCard.explanation)}</div>
        </div>
      `
          : ''
      }
    </div>
  `;
}

function bindParaphraseEvents(container, ctx, pCard) {
  const { state, grantXp, logMistake } = ctx;
  const input = container.querySelector('#paraInput');
  const form = container.querySelector('#paraForm');

  if (input && !uiState.paraEval) {
    setTimeout(() => input.focus(), 10);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        form.requestSubmit();
      }
    });
  }

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (uiState.paraEval) return;
    uiState.paraInput = input.value;
    const ev = evaluateTranslation(uiState.paraInput, pCard.targetEn, pCard.alternatives);
    uiState.paraEval = ev;
    if (ev.score >= 85) {
      uiState.combo += 1;
      playSfx(uiState.combo >= 3 ? 'combo' : 'success', state.settings.sound);
      grantXp(26, { statKey: 'paraphrasesSolved', questKey: 'sentences', combo: uiState.combo });
    } else if (ev.score >= 65) {
      playSfx('success', state.settings.sound);
      grantXp(12, { statKey: 'paraphrasesSolved' });
    } else {
      uiState.combo = 0;
      playSfx('miss', state.settings.sound);
      logMistake({
        itemId: pCard.id,
        kind: '✨ C1 Dönüştür',
        level: pCard.level,
        prompt: `${pCard.baseEn} [${pCard.cue}]`,
        userAttempt: uiState.paraInput,
        correct: pCard.targetEn,
        rule: pCard.explanation,
      });
    }
    renderSentencesView(container, ctx, { rebuildDeck: false });
  });

  container.querySelector('#paraRevealBtn')?.addEventListener('click', () => {
    uiState.paraInput = input ? input.value : '';
    uiState.combo = 0;
    uiState.paraEval = {
      score: 0,
      tier: 'miss',
      diff: evaluateTranslation('', pCard.targetEn).diff,
    };
    playSfx('flip', state.settings.sound);
    renderSentencesView(container, ctx, { rebuildDeck: false });
  });

  container.querySelector('#paraRetryBtn')?.addEventListener('click', () => {
    uiState.paraEval = null;
    uiState.paraInput = '';
    renderSentencesView(container, ctx, { rebuildDeck: false });
  });

  const nextPara = () => {
    uiState.paraIdx = (uiState.paraIdx + 1) % uiState.paraDeck.length;
    uiState.paraInput = '';
    uiState.paraEval = null;
    renderSentencesView(container, ctx, { rebuildDeck: false });
  };
  container.querySelector('#paraNextBtn')?.addEventListener('click', nextPara);
  container.querySelector('#paraSkipBtn')?.addEventListener('click', nextPara);
}

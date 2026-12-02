/**
 * B1–C1 Vocabulary Lab (Oxford 3000/5000 & AWL)
 * 4 Modes:
 *   1) 'flashcard'  — 3D SRS Flashcards with IPA, collocations, synonyms, EN/TR examples
 *   2) 'recall'     — Active Typing Recall (TR meaning + cloze sentence + IPA hint -> type EN word)
 *   3) 'match'      — Quizlet-inspired timed 6-pair Speed Match Arena with combo & personal best
 *   4) 'vault'      — Searchable B1-C1 Lexicon / Glossary with instant TTS & mastery status
 */
import { sortDeckBySRS, previewIntervals, getMasteryStatus } from '../engine/srs.js';
import { evaluateSingleWord } from '../engine/evaluator.js';
import { playSfx } from '../engine/audio.js';
import { saveState } from '../engine/storage.js';
import { esc, shuffle, levelBadge } from '../engine/ui.js';

const vState = {
  mode: 'flashcard', // 'flashcard' | 'recall' | 'match' | 'vault'
  category: 'ALL',
  searchQuery: '',
  deck: [],
  idx: 0,
  flipped: false,
  combo: 0,
  // Recall state
  recallInput: '',
  recallResult: null,
  recallHintShown: false,
  // Match game state
  matchTiles: [],
  matchSelected: null,
  matchWrongPair: [],
  matchSolvedIds: new Set(),
  matchStartMs: 0,
  matchElapsedMs: 0,
  matchTimerId: null,
  matchDone: false,
};

function clearMatchTimer() {
  if (vState.matchTimerId) {
    clearInterval(vState.matchTimerId);
    vState.matchTimerId = null;
  }
}

function initMatchRound(pool) {
  clearMatchTimer();
  const sample = shuffle(pool).slice(0, Math.min(6, pool.length));
  const tiles = [];
  sample.forEach((item) => {
    tiles.push({ uid: `en-${item.id}`, pairId: item.id, side: 'en', text: item.word, sub: item.ipa, level: item.level });
    tiles.push({ uid: `tr-${item.id}`, pairId: item.id, side: 'tr', text: item.tr.split(';')[0], sub: item.pos, level: item.level });
  });
  vState.matchTiles = shuffle(tiles);
  vState.matchSelected = null;
  vState.matchWrongPair = [];
  vState.matchSolvedIds = new Set();
  vState.matchStartMs = Date.now();
  vState.matchElapsedMs = 0;
  vState.matchDone = false;
}

export function renderVocabularyView(container, ctx, { rebuildDeck = true } = {}) {
  const { state, allVocab } = ctx;
  const levelFilter = state.settings.levelFilter;
  const categories = ['ALL', ...new Set(allVocab.map((w) => w.category))];

  if (rebuildDeck) {
    const filtered = allVocab.filter((w) => {
      if (levelFilter !== 'ALL' && w.level !== levelFilter) return false;
      if (vState.category !== 'ALL' && w.category !== vState.category) return false;
      return true;
    });
    vState.deck = sortDeckBySRS(filtered, state.srs);
    vState.idx = 0;
    vState.flipped = false;
    vState.recallInput = '';
    vState.recallResult = null;
    vState.recallHintShown = false;
    if (vState.mode === 'match') {
      initMatchRound(vState.deck);
    } else {
      clearMatchTimer();
    }
  }

  const toolbarHtml = `
    <div class="mode-toolbar">
      <div class="mode-tabs" role="tablist">
        <button class="mode-tab ${vState.mode === 'flashcard' ? 'active' : ''}" data-vmode="flashcard">🃏 3D Kartlar (SRS)</button>
        <button class="mode-tab ${vState.mode === 'recall' ? 'active' : ''}" data-vmode="recall">⌨️ Yazarak Hatırla</button>
        <button class="mode-tab ${vState.mode === 'match' ? 'active' : ''}" data-vmode="match">⚡ Hız Eşleştirme</button>
        <button class="mode-tab ${vState.mode === 'vault' ? 'active' : ''}" data-vmode="vault">📖 Kelime Sözlüğü</button>
      </div>

      <div class="filter-group">
        <select class="select-input" id="vocabCatFilter" aria-label="Kategori filtresi">
          ${categories
            .map((c) => `<option value="${esc(c)}" ${vState.category === c ? 'selected' : ''}>${c === 'ALL' ? 'Tüm Kategoriler' : esc(c)}</option>`)
            .join('')}
        </select>
      </div>
    </div>
  `;

  if (!vState.deck.length) {
    container.innerHTML = `${toolbarHtml}<div class="panel" style="text-align:center;padding:40px;">Bu filtrede kelime bulunamadı.</div>`;
    bindVocabToolbar(container, ctx);
    return;
  }

  let body = '';
  if (vState.mode === 'flashcard') body = renderVocabFlashcard(vState.deck[vState.idx], state);
  else if (vState.mode === 'recall') body = renderVocabRecall(vState.deck[vState.idx]);
  else if (vState.mode === 'match') body = renderVocabMatch(state);
  else body = renderVocabVault(vState.deck, state);

  container.innerHTML = `${toolbarHtml}${body}`;
  bindVocabToolbar(container, ctx);
  bindVocabInteractions(container, ctx);
}

function renderVocabFlashcard(card, state) {
  const intervals = previewIntervals(state.srs[card.id]);
  const progressPct = Math.round(((vState.idx + 1) / vState.deck.length) * 100);

  return `
    <div class="study-stage">
      <div class="session-bar">
        <span class="small muted" style="font-weight:700;">Kelime ${vState.idx + 1} / ${vState.deck.length}</span>
        <div class="session-progress-track">
          <div class="session-progress-fill" style="width:${progressPct}%"></div>
        </div>
        ${vState.combo >= 2 ? `<span class="combo-pill">🔥 ${vState.combo}x</span>` : ''}
        <div class="flex-row">
          <button class="btn btn-secondary btn-sm" id="shuffleVocabBtn" title="Kelime destesini karıştır">🔀 Karıştır</button>
          <button class="btn btn-secondary btn-sm" id="skipVocabBtn">Atla →</button>
        </div>
      </div>

      <div class="flip-scene dynamic">
        <div class="flip-card ${vState.flipped ? 'is-flipped' : ''}" id="vocabFlipCard">
          <div class="flip-face front">
            <div class="card-meta-row">
              <div class="card-meta-left">
                ${levelBadge(card.level)}
                <span class="tag-chip">${esc(card.pos)}</span>
                <span class="tag-chip accent">${esc(card.category)}</span>
              </div>
              <span class="small muted">${esc(card.source || 'Oxford 5000')}</span>
            </div>

            <div class="card-center-body">
              <div class="card-direction-label">🇹🇷 TÜRKÇE ANLAM → İNGİLİZCE KELİMEYİ HATIRLA</div>
              <p class="card-main-text">${esc(card.tr)}</p>
              <div class="card-sub-text">“${esc(card.exampleTr)}”</div>
            </div>

            <div class="card-footer-hint">
              <span>Çevirmek için tıkla veya <span class="kbd">Space</span></span>
              <span>İpucu: ${esc(card.pos)}</span>
            </div>
          </div>

          <div class="flip-face back">
            <div class="card-meta-row">
              <div class="card-meta-left">
                ${levelBadge(card.level)}
                <span class="tag-chip">${esc(card.pos)}</span>
              </div>
              <span class="small muted">${esc(card.source || 'Oxford 5000')}</span>
            </div>

            <div class="card-center-body" style="padding:14px 0;">
              <h2 class="card-main-word">${esc(card.word)}</h2>
              <div class="ipa-text">${esc(card.ipa)}</div>
              <div class="card-sub-text" style="margin-top:8px;">${esc(card.enDef)}</div>

              <div class="grammar-insight" style="text-align:left;margin-top:16px;">
                <div class="flex-between" style="margin-bottom:6px;">
                  <strong class="small muted">BAĞLAMDA KULLANIM</strong>
                </div>
                <div style="font-family:var(--font-serif);font-size:1.12rem;font-weight:600;">${esc(card.exampleEn)}</div>
                <div class="small muted" style="margin-top:4px;">${esc(card.exampleTr)}</div>
              </div>

              ${
                card.collocations?.length
                  ? `<div class="collocation-list">
                      ${card.collocations.map((c) => `<span class="collocation-pill">🔗 ${esc(c)}</span>`).join('')}
                      ${(card.synonyms || []).map((s) => `<span class="collocation-pill">≈ ${esc(s)}</span>`).join('')}
                    </div>`
                  : ''
              }
            </div>

            <div class="card-footer-hint">
              <span>Kısayollar: <span class="kbd">1</span>–<span class="kbd">4</span></span>
              <span>${esc(card.source || 'Oxford 5000')}</span>
            </div>
          </div>
        </div>
      </div>

      ${
        vState.flipped
          ? `
        <div class="srs-rating-grid">
          ${intervals
            .map(
              (it) => `
            <button class="srs-btn" data-vsrs-q="${it.quality}" data-q="${it.quality}">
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
          <button class="btn btn-primary" id="flipVocabBtn">Cevabı Göster <span class="kbd" style="margin-left:4px;background:rgba(255,255,255,0.2);color:inherit;border:none;">Space</span></button>
        </div>
      `
      }
    </div>
  `;
}

function renderVocabRecall(card) {
  const progressPct = Math.round(((vState.idx + 1) / vState.deck.length) * 100);
  // Mask target word inside example sentence
  const regex = new RegExp(`\\b${card.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\w*\\b`, 'gi');
  const maskedSentence = card.exampleEn.replace(regex, '______');

  return `
    <div class="study-stage">
      <div class="session-bar">
        <span class="small muted" style="font-weight:700;">Aktif Hatırlama ${vState.idx + 1} / ${vState.deck.length}</span>
        <div class="session-progress-track"><div class="session-progress-fill" style="width:${progressPct}%"></div></div>
        ${vState.combo >= 2 ? `<span class="combo-pill">🔥 ${vState.combo}x</span>` : ''}
        <div class="flex-row">
          <button class="btn btn-secondary btn-sm" id="shuffleVocabBtn" title="Kelime destesini karıştır">🔀 Karıştır</button>
          <button class="btn btn-secondary btn-sm" id="skipVocabBtn">Atla →</button>
        </div>
      </div>

      <div class="translation-card">
        <div class="card-meta-row">
          <div class="card-meta-left">
            ${levelBadge(card.level)}
            <span class="tag-chip">${esc(card.pos)}</span>
            <span class="tag-chip accent">${esc(card.category)}</span>
          </div>
          <span class="ipa-text">${vState.recallHintShown ? esc(card.ipa) : `${card.word.length} harf`}</span>
        </div>

        <div class="prompt-sentence-box">
          <div class="card-direction-label">🇹🇷 ANLAM & İNGİLİZCE BAĞLAM</div>
          <p class="prompt-sentence" style="margin-bottom:10px;">${esc(card.tr)}</p>
          <div class="small muted" style="margin-bottom:8px;"><em>${esc(card.enDef)}</em></div>
          <div style="font-family:var(--font-serif);font-size:1.12rem;">“${esc(maskedSentence)}”</div>
          ${
            vState.recallHintShown
              ? `<div class="hint-box"><strong>İpucu:</strong> İlk harfler: <code>${esc(card.word.slice(0, 2))}···${esc(card.word.slice(-1))}</code> · Telaffuz: ${esc(card.ipa)}</div>`
              : ''
          }
        </div>

        <form id="recallForm" class="flex-row">
          <input
            type="text"
            class="text-input"
            id="recallInput"
            style="flex:1;min-width:200px;font-size:1.05rem;font-weight:600;"
            placeholder="İngilizce kelimeyi yaz..."
            value="${esc(vState.recallInput)}"
            ${vState.recallResult ? 'disabled' : ''}
            autocomplete="off"
          />
          ${
            !vState.recallResult
              ? `
            <button type="button" class="btn btn-secondary" id="recallHintBtn">💡 İpucu</button>
            <button type="submit" class="btn btn-primary">Kontrol Et</button>
          `
              : `<button type="button" class="btn btn-primary" id="nextRecallBtn">Sonraki Kelime →</button>`
          }
        </form>

        ${
          vState.recallResult
            ? `
          <div class="diff-result-panel ${vState.recallResult.exact ? 'perfect' : vState.recallResult.close ? 'close' : 'miss'}">
            <div class="flex-between">
              <div>
                <strong>${
                  vState.recallResult.exact
                    ? '✅ Tam isabet!'
                    : vState.recallResult.close
                    ? '🟡 Çok yakın (ufak yazım farkı)!'
                    : '❌ Doğru kelime:'
                }</strong>
                <span style="font-family:var(--font-serif);font-size:1.3rem;font-weight:700;margin-left:8px;">${esc(card.word)}</span>
                <span class="ipa-text" style="margin-left:6px;">${esc(card.ipa)}</span>
              </div>
            </div>
            <div class="grammar-insight">
              <strong>Örnek:</strong> ${esc(card.exampleEn)}<br/>
              <span class="small muted">${esc(card.exampleTr)}</span>
            </div>
          </div>
        `
            : ''
        }
      </div>
    </div>
  `;
}

function renderVocabMatch(state) {
  const best = state.stats.bestMatchTimeMs ? `${(state.stats.bestMatchTimeMs / 1000).toFixed(1)} sn` : '—';
  const curSec = (vState.matchElapsedMs / 1000).toFixed(1);

  return `
    <div class="panel">
      <div class="flex-between">
        <div>
          <h3 class="panel-title">⚡ Hız Eşleştirme Arenası (Quizlet Match İlhamı)</h3>
          <span class="small muted">6 B1–C1 İngilizce kelimeyi Türkçe karşılıklarıyla en hızlı şekilde eşleştir!</span>
        </div>
        <div class="flex-row">
          <span class="tag-chip accent" id="matchTimerDisplay">⏱ ${curSec} sn</span>
          <span class="tag-chip">🏆 Rekor: ${best}</span>
          <button class="btn btn-secondary btn-sm" id="restartMatchBtn">↻ Yeni Tur</button>
        </div>
      </div>

      ${
        vState.matchDone
          ? `
        <div style="text-align:center;padding:34px 16px;">
          <div style="font-size:2.6rem;">🏆</div>
          <h2 style="margin:8px 0 4px;">Tur Tamamlandı: ${curSec} saniye!</h2>
          <p class="muted">+35 XP kazandın. Hızını ve B1–C1 reflekslerini yeni turla test et.</p>
          <button class="btn btn-primary mt-12" id="playAgainMatchBtn">⚡ Yeni 6 Kelimeyle Oyna</button>
        </div>
      `
          : `
        <div class="match-grid">
          ${vState.matchTiles
            .map((t, i) => {
              const isMatched = vState.matchSolvedIds.has(t.pairId);
              const isSel = vState.matchSelected === i;
              const isWrong = vState.matchWrongPair.includes(i);
              return `
                <button
                  type="button"
                  class="match-tile ${isMatched ? 'matched' : ''} ${isSel ? 'selected' : ''} ${isWrong ? 'wrong' : ''}"
                  data-mtile="${i}"
                >
                  <span>${esc(t.text)}</span>
                  <span class="small muted" style="font-weight:500;font-size:0.73rem;">${esc(t.sub || '')}</span>
                </button>
              `;
            })
            .join('')}
        </div>
      `
      }
    </div>
  `;
}

function renderVocabVault(deck, state) {
  const q = vState.searchQuery.trim().toLowerCase();
  const list = q
    ? deck.filter(
        (w) =>
          w.word.toLowerCase().includes(q) ||
          w.tr.toLowerCase().includes(q) ||
          w.category.toLowerCase().includes(q)
      )
    : deck;

  return `
    <div class="panel mb-16">
      <div class="flex-between">
        <input
          type="search"
          class="text-input"
          id="vocabSearchInput"
          style="flex:1;min-width:220px;"
          placeholder="İngilizce veya Türkçe kelime ara..."
          value="${esc(vState.searchQuery)}"
        />
        <span class="small muted">${list.length} kelime listeleniyor</span>
      </div>
    </div>

    <div class="vocab-list-grid">
      ${list
        .map((w) => {
          const st = getMasteryStatus(state.srs[w.id]);
          const stLabel = st === 'mastered' ? '✓ Ustalaşıldı' : st === 'learning' ? '↻ Öğreniliyor' : '• Yeni';
          return `
            <div class="vocab-row-card">
              <div class="flex-between">
                <div class="flex-row">
                  ${levelBadge(w.level)}
                  <strong style="font-family:var(--font-serif);font-size:1.25rem;">${esc(w.word)}</strong>
                  <span class="ipa-text small">${esc(w.ipa)}</span>
                  <span class="tag-chip">${esc(w.pos)}</span>
                </div>
                <span class="small muted">${esc(w.category)}</span>
              </div>
              <div style="font-weight:700;color:var(--primary);">${esc(w.tr)}</div>
              <div class="small muted">${esc(w.enDef)}</div>
              <div class="small" style="background:var(--bg);padding:9px 11px;border-radius:8px;border:1px solid var(--border);">
                <div>${esc(w.exampleEn)}</div>
                <div class="muted" style="margin-top:2px;">${esc(w.exampleTr)}</div>
              </div>
              <div class="flex-between">
                <div class="flex-row">
                  ${(w.collocations || []).slice(0, 2).map((c) => `<span class="collocation-pill">${esc(c)}</span>`).join('')}
                </div>
                <span class="small muted">${stLabel}</span>
              </div>
            </div>
          `;
        })
        .join('')}
    </div>
  `;
}

function bindVocabToolbar(container, ctx) {
  container.querySelectorAll('[data-vmode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      vState.mode = btn.dataset.vmode;
      vState.flipped = false;
      vState.recallResult = null;
      vState.recallInput = '';
      vState.recallHintShown = false;
      if (vState.mode === 'match') initMatchRound(vState.deck);
      else clearMatchTimer();
      renderVocabularyView(container, ctx, { rebuildDeck: false });
    });
  });

  container.querySelector('#vocabCatFilter')?.addEventListener('change', (e) => {
    vState.category = e.target.value;
    renderVocabularyView(container, ctx, { rebuildDeck: true });
  });
}

function nextVocabCard(container, ctx) {
  vState.idx = (vState.idx + 1) % vState.deck.length;
  vState.flipped = false;
  vState.recallInput = '';
  vState.recallResult = null;
  vState.recallHintShown = false;
  renderVocabularyView(container, ctx, { rebuildDeck: false });
}

function bindVocabInteractions(container, ctx) {
  const { state, grantXp, rateSrsCard } = ctx;
  const card = vState.deck[vState.idx];

  // Flashcard interactions
  container.querySelector('#skipVocabBtn')?.addEventListener('click', () => nextVocabCard(container, ctx));
  container.querySelector('#shuffleVocabBtn')?.addEventListener('click', () => {
    vState.deck = shuffle(vState.deck);
    vState.idx = 0;
    vState.flipped = false;
    vState.recallInput = '';
    vState.recallResult = null;
    vState.recallHintShown = false;
    playSfx('click', state.settings.sound);
    ctx.notify(`🔀 ${vState.deck.length} kelime karıştırıldı!`);
    renderVocabularyView(container, ctx, { rebuildDeck: false });
  });
  container.querySelector('#vocabFlipCard')?.addEventListener('click', () => {
    vState.flipped = !vState.flipped;
    playSfx('flip', state.settings.sound);
    renderVocabularyView(container, ctx, { rebuildDeck: false });
  });
  container.querySelector('#flipVocabBtn')?.addEventListener('click', () => {
    vState.flipped = true;
    playSfx('flip', state.settings.sound);
    renderVocabularyView(container, ctx, { rebuildDeck: false });
  });
  container.querySelectorAll('[data-vsrs-q]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const q = Number(btn.dataset.vsrsQ);
      rateSrsCard(card.id, q);
      if (q >= 3) {
        vState.combo += 1;
        playSfx(vState.combo >= 3 ? 'combo' : 'success', state.settings.sound);
        grantXp(q === 4 ? 14 : 10, { statKey: 'vocabReviewed', questKey: 'vocab', combo: vState.combo });
      } else {
        vState.combo = 0;
        playSfx('click', state.settings.sound);
        grantXp(4, { statKey: 'vocabReviewed' });
      }
      nextVocabCard(container, ctx);
    });
  });

  // Recall interactions
  const recallInput = container.querySelector('#recallInput');
  if (recallInput && !vState.recallResult) setTimeout(() => recallInput.focus(), 10);

  container.querySelector('#recallHintBtn')?.addEventListener('click', () => {
    vState.recallInput = recallInput ? recallInput.value : '';
    vState.recallHintShown = true;
    playSfx('click', state.settings.sound);
    renderVocabularyView(container, ctx, { rebuildDeck: false });
  });

  container.querySelector('#recallForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (vState.recallResult) return;
    vState.recallInput = recallInput.value;
    const res = evaluateSingleWord(vState.recallInput, card.word);
    vState.recallResult = res;
    if (res.exact || res.close) {
      vState.combo += 1;
      playSfx(vState.combo >= 3 ? 'combo' : 'success', state.settings.sound);
      rateSrsCard(card.id, res.exact ? 3 : 2);
      grantXp(res.exact ? 18 : 12, { statKey: 'vocabReviewed', questKey: 'vocab', combo: vState.combo });
    } else {
      vState.combo = 0;
      playSfx('miss', state.settings.sound);
      rateSrsCard(card.id, 1);
      ctx.logMistake({
        itemId: card.id,
        kind: '❖ Kelime Hatırlama',
        level: card.level,
        prompt: `${card.tr} (${card.pos})`,
        userAttempt: vState.recallInput,
        correct: card.word,
        rule: `${card.enDef} — Örnek: ${card.exampleEn}`,
      });
    }
    renderVocabularyView(container, ctx, { rebuildDeck: false });
  });

  container.querySelector('#nextRecallBtn')?.addEventListener('click', () => nextVocabCard(container, ctx));

  // Match game timer & tile clicking
  if (vState.mode === 'match' && !vState.matchDone) {
    clearMatchTimer();
    vState.matchTimerId = setInterval(() => {
      vState.matchElapsedMs = Date.now() - vState.matchStartMs;
      const el = container.querySelector('#matchTimerDisplay');
      if (el) el.textContent = `⏱ ${(vState.matchElapsedMs / 1000).toFixed(1)} sn`;
    }, 100);
  }

  const restartMatch = () => {
    initMatchRound(vState.deck);
    renderVocabularyView(container, ctx, { rebuildDeck: false });
  };
  container.querySelector('#restartMatchBtn')?.addEventListener('click', restartMatch);
  container.querySelector('#playAgainMatchBtn')?.addEventListener('click', restartMatch);

  container.querySelectorAll('[data-mtile]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.mtile);
      const tile = vState.matchTiles[idx];
      if (!tile || vState.matchSolvedIds.has(tile.pairId)) return;

      if (vState.matchSelected === null) {
        vState.matchSelected = idx;
        vState.matchWrongPair = [];
        playSfx('click', state.settings.sound);
        renderVocabularyView(container, ctx, { rebuildDeck: false });
        return;
      }

      if (vState.matchSelected === idx) {
        vState.matchSelected = null;
        renderVocabularyView(container, ctx, { rebuildDeck: false });
        return;
      }

      const prev = vState.matchTiles[vState.matchSelected];
      if (prev.pairId === tile.pairId && prev.side !== tile.side) {
        vState.matchSolvedIds.add(tile.pairId);
        vState.matchSelected = null;
        vState.matchWrongPair = [];
        playSfx('success', state.settings.sound);

        if (vState.matchSolvedIds.size === vState.matchTiles.length / 2) {
          clearMatchTimer();
          vState.matchElapsedMs = Date.now() - vState.matchStartMs;
          vState.matchDone = true;
          if (!state.stats.bestMatchTimeMs || vState.matchElapsedMs < state.stats.bestMatchTimeMs) {
            state.stats.bestMatchTimeMs = vState.matchElapsedMs;
            saveState(state);
          }
          playSfx('combo', state.settings.sound);
          grantXp(35, { statKey: 'vocabReviewed', questKey: 'vocab' });
        }
        renderVocabularyView(container, ctx, { rebuildDeck: false });
      } else {
        vState.matchWrongPair = [vState.matchSelected, idx];
        vState.matchSelected = null;
        playSfx('miss', state.settings.sound);
        renderVocabularyView(container, ctx, { rebuildDeck: false });
        setTimeout(() => {
          vState.matchWrongPair = [];
          if (vState.mode === 'match' && !vState.matchDone) {
            renderVocabularyView(container, ctx, { rebuildDeck: false });
          }
        }, 420);
      }
    });
  });

  // Vault Search
  const searchEl = container.querySelector('#vocabSearchInput');
  if (searchEl) {
    searchEl.addEventListener('input', (e) => {
      vState.searchQuery = e.target.value;
      const pos = searchEl.selectionStart;
      renderVocabularyView(container, ctx, { rebuildDeck: false });
      const newInput = container.querySelector('#vocabSearchInput');
      if (newInput) {
        newInput.focus();
        newInput.setSelectionRange(pos, pos);
      }
    });
  }
}

export function cleanupVocabView() {
  clearMatchTimer();
}

export function handleVocabShortcut(e, container, ctx) {
  if (vState.mode !== 'flashcard') return false;
  const card = vState.deck[vState.idx];
  if (!card) return false;
  if (e.code === 'Space') {
    e.preventDefault();
    vState.flipped = !vState.flipped;
    playSfx('flip', ctx.state.settings.sound);
    renderVocabularyView(container, ctx, { rebuildDeck: false });
    return true;
  }
  if (vState.flipped && ['1', '2', '3', '4'].includes(e.key)) {
    e.preventDefault();
    container.querySelector(`[data-vsrs-q="${e.key}"]`)?.click();
    return true;
  }
  return false;
}

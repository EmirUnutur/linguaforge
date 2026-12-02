/**
 * Cloze Context Arena (Clozemaster & Lingvist inspired)
 * + Turkish-Learner Error Spotting ("Tuzak Avı")
 */
import { CLOZE_DATA } from '../data/cloze.js';
import { ERROR_SPOTTING_DATA } from '../data/expressions.js';
import { evaluateSingleWord } from '../engine/evaluator.js';
import { playSfx } from '../engine/audio.js';
import { esc, shuffle, levelBadge } from '../engine/ui.js';

const cState = {
  tab: 'cloze', // 'cloze' | 'traps'
  clozeInputMode: 'choice', // 'choice' | 'typing'
  clozeDeck: [],
  clozeIdx: 0,
  clozeOptions: [],
  clozePicked: null,
  clozeTyped: '',
  clozeSolved: false,
  clozeCorrect: false,
  combo: 0,
  // Error spotting state
  trapDeck: [],
  trapIdx: 0,
  trapWrongClicks: [],
  trapSolved: false,
};

function setupClozeItem(item) {
  cState.clozeOptions = item ? shuffle(item.options) : [];
  cState.clozePicked = null;
  cState.clozeTyped = '';
  cState.clozeSolved = false;
  cState.clozeCorrect = false;
}

function setupTrapItem() {
  cState.trapWrongClicks = [];
  cState.trapSolved = false;
}

export function renderClozeView(container, ctx, { rebuild = true } = {}) {
  const { state } = ctx;
  const lvl = state.settings.levelFilter;

  if (rebuild) {
    cState.clozeDeck = shuffle(CLOZE_DATA.filter((i) => lvl === 'ALL' || i.level === lvl));
    cState.clozeIdx = 0;
    setupClozeItem(cState.clozeDeck[0]);

    cState.trapDeck = shuffle(ERROR_SPOTTING_DATA.filter((i) => lvl === 'ALL' || i.level === lvl));
    cState.trapIdx = 0;
    setupTrapItem();
  }

  const toolbarHtml = `
    <div class="mode-toolbar">
      <div class="mode-tabs">
        <button class="mode-tab ${cState.tab === 'cloze' ? 'active' : ''}" data-ctab="cloze">◫ Bağlam Boşluk Doldurma (Cloze)</button>
        <button class="mode-tab ${cState.tab === 'traps' ? 'active' : ''}" data-ctab="traps">🎯 Türkçe Tuzak Avı (Hata Bul)</button>
      </div>
      ${
        cState.tab === 'cloze'
          ? `
        <div class="filter-group">
          <button class="pill-btn ${cState.clozeInputMode === 'choice' ? 'btn-soft' : ''}" data-cmode="choice">4 Şıklı Mod</button>
          <button class="pill-btn ${cState.clozeInputMode === 'typing' ? 'btn-soft' : ''}" data-cmode="typing">⌨️ Yazarak (2x XP)</button>
        </div>
      `
          : `<span class="small muted">Cümledeki Türkçe kaynaklı hatanın üstüne tıkla!</span>`
      }
    </div>
  `;

  let body = '';
  if (cState.tab === 'cloze') {
    body = renderClozeCard(cState.clozeDeck[cState.clozeIdx], cState.clozeIdx, cState.clozeDeck.length);
  } else {
    body = renderTrapCard(cState.trapDeck[cState.trapIdx], cState.trapIdx, cState.trapDeck.length);
  }

  container.innerHTML = `${toolbarHtml}<div class="study-stage">${body}</div>`;
  bindClozeEvents(container, ctx);
}

function renderClozeCard(item, idx, total) {
  if (!item) return `<div class="panel">Bu seviyede Cloze sorusu bulunamadı.</div>`;
  const pct = Math.round(((idx + 1) / total) * 100);
  const blankClass = cState.clozeSolved ? (cState.clozeCorrect ? 'filled-ok' : 'filled-bad') : '';
  const blankDisplay = cState.clozeSolved ? item.answer : '________';

  return `
    <div class="session-bar">
      <span class="small muted" style="font-weight:700;">Bağlam ${idx + 1} / ${total}</span>
      <div class="session-progress-track"><div class="session-progress-fill" style="width:${pct}%"></div></div>
      ${cState.combo >= 2 ? `<span class="combo-pill">🔥 ${cState.combo}x</span>` : ''}
      <button class="btn btn-secondary btn-sm" id="nextClozeSkip">Atla →</button>
    </div>

    <div class="translation-card">
      <div class="card-meta-row">
        <div class="card-meta-left">
          ${levelBadge(item.level)}
          <span class="tag-chip accent">Clozemaster / Lingvist Modu</span>
        </div>
      </div>

      <div class="prompt-sentence-box">
        <p class="cloze-sentence">
          ${esc(item.before)}
          <span class="cloze-blank ${blankClass}">${esc(blankDisplay)}</span>
          ${esc(item.after)}
        </p>
        <div class="card-sub-text" style="margin-top:14px;">🇹🇷 ${esc(item.trClue)}</div>
      </div>

      ${
        cState.clozeInputMode === 'choice'
          ? `
        <div class="choice-grid">
          ${cState.clozeOptions
            .map((opt, i) => {
              let cls = '';
              if (cState.clozeSolved) {
                if (opt === item.answer) cls = 'correct';
                else if (opt === cState.clozePicked) cls = 'wrong';
              }
              return `
                <button type="button" class="choice-btn ${cls}" data-choice="${esc(opt)}" ${cState.clozeSolved ? 'disabled' : ''}>
                  <span class="kbd">${i + 1}</span>
                  <span>${esc(opt)}</span>
                </button>
              `;
            })
            .join('')}
        </div>
      `
          : `
        <form id="clozeTypeForm" class="flex-row mt-12">
          <input
            type="text"
            class="text-input"
            id="clozeTypeInput"
            style="flex:1;font-size:1.05rem;font-weight:600;"
            placeholder="Kelimeyi yaz (${item.answer.length} harf, ${item.answer[0]}...)"
            value="${esc(cState.clozeTyped)}"
            ${cState.clozeSolved ? 'disabled' : ''}
            autocomplete="off"
          />
          ${
            !cState.clozeSolved
              ? `<button type="submit" class="btn btn-primary">Kontrol Et (2x XP)</button>`
              : ''
          }
        </form>
      `
      }

      ${
        cState.clozeSolved
          ? `
        <div class="diff-result-panel ${cState.clozeCorrect ? 'perfect' : 'miss'}">
          <div class="flex-between">
            <strong>${cState.clozeCorrect ? '✅ Doğru bağlam eşleşmesi!' : `❌ Doğru cevap: “${esc(item.answer)}”`}</strong>
            <button type="button" class="btn btn-primary btn-sm" id="nextClozeBtn">Sonraki Soru →</button>
          </div>
          <div class="grammar-insight">${esc(item.note)}</div>
        </div>
      `
          : ''
      }
    </div>
  `;
}

function renderTrapCard(item, idx, total) {
  if (!item) return `<div class="panel">Bu seviyede tuzak sorusu bulunamadı.</div>`;
  const pct = Math.round(((idx + 1) / total) * 100);

  return `
    <div class="session-bar">
      <span class="small muted" style="font-weight:700;">Tuzak ${idx + 1} / ${total}</span>
      <div class="session-progress-track"><div class="session-progress-fill" style="width:${pct}%"></div></div>
      ${cState.combo >= 2 ? `<span class="combo-pill">🔥 ${cState.combo}x</span>` : ''}
      <button class="btn btn-secondary btn-sm" id="nextTrapSkip">Atla →</button>
    </div>

    <div class="translation-card">
      <div class="card-meta-row">
        <div class="card-meta-left">
          ${levelBadge(item.level)}
          <span class="tag-chip accent">⚠️ ${esc(item.category)}</span>
        </div>
        <span class="small muted">Cambridge Turkish-Learner Corpus</span>
      </div>

      <div class="prompt-sentence-box">
        <div class="card-direction-label">HATALI BÖLÜMÜ BUL VE ÜZERİNE TIKLA</div>
        <div class="cloze-sentence" style="line-height:1.55;">
          ${item.segments
            .map((seg, i) => {
              let cls = '';
              if (cState.trapSolved && i === item.errorIndex) cls = 'found-bug';
              else if (cState.trapWrongClicks.includes(i)) cls = 'wrong-pick';
              return `<span class="error-segment ${cls}" data-seg="${i}">${esc(seg)}</span>`;
            })
            .join(' ')}
        </div>
      </div>

      ${
        cState.trapSolved
          ? `
        <div class="diff-result-panel perfect">
          <div class="flex-between">
            <div>
              <strong>✅ Tuzağı yakaladın!</strong>
              <span class="tag-chip" style="margin-left:8px;">Doğrusu: <strong>${esc(item.fix)}</strong></span>
            </div>
          </div>
          <div class="grammar-insight">${esc(item.explanation)}</div>
          <div style="text-align:right;margin-top:12px;">
            <button type="button" class="btn btn-primary" id="nextTrapBtn">Sonraki Tuzak →</button>
          </div>
        </div>
      `
          : `
        <div class="small muted">
          ${
            cState.trapWrongClicks.length
              ? '❌ O bölüm gramer açısından doğru. Başka bir ifadeye dikkatlice bak!'
              : 'İpucu: Türkçeden birebir çeviri, edat (preposition), false friend veya devrik yapı hatalarına odaklan.'
          }
        </div>
      `
      }
    </div>
  `;
}

function bindClozeEvents(container, ctx) {
  const { state, grantXp } = ctx;

  container.querySelectorAll('[data-ctab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      cState.tab = btn.dataset.ctab;
      renderClozeView(container, ctx, { rebuild: false });
    });
  });

  container.querySelectorAll('[data-cmode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      cState.clozeInputMode = btn.dataset.cmode;
      setupClozeItem(cState.clozeDeck[cState.clozeIdx]);
      renderClozeView(container, ctx, { rebuild: false });
    });
  });

  // Cloze Choice
  const curCloze = cState.clozeDeck[cState.clozeIdx];
  container.querySelectorAll('[data-choice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (cState.clozeSolved || !curCloze) return;
      const val = btn.dataset.choice;
      cState.clozePicked = val;
      cState.clozeSolved = true;
      cState.clozeCorrect = val.toLowerCase() === curCloze.answer.toLowerCase();
      if (cState.clozeCorrect) {
        cState.combo += 1;
        playSfx(cState.combo >= 3 ? 'combo' : 'success', state.settings.sound);
        grantXp(14, { statKey: 'clozeSolved', questKey: 'clozeOrTrap', combo: cState.combo });
      } else {
        cState.combo = 0;
        playSfx('miss', state.settings.sound);
        ctx.logMistake({
          itemId: curCloze.id,
          kind: '◫ Cloze Bağlam',
          level: curCloze.level,
          prompt: `${curCloze.before} ____ ${curCloze.after}`,
          userAttempt: val,
          correct: curCloze.answer,
          rule: curCloze.note,
        });
      }
      renderClozeView(container, ctx, { rebuild: false });
    });
  });

  // Cloze Typing
  const typeInput = container.querySelector('#clozeTypeInput');
  if (typeInput && !cState.clozeSolved) setTimeout(() => typeInput.focus(), 10);

  container.querySelector('#clozeTypeForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (cState.clozeSolved || !curCloze) return;
    cState.clozeTyped = typeInput.value;
    const res = evaluateSingleWord(cState.clozeTyped, curCloze.answer);
    cState.clozeSolved = true;
    cState.clozeCorrect = res.exact || res.close;
    if (cState.clozeCorrect) {
      cState.combo += 1;
      playSfx('combo', state.settings.sound);
      grantXp(28, { statKey: 'clozeSolved', questKey: 'clozeOrTrap', combo: cState.combo });
    } else {
      cState.combo = 0;
      playSfx('miss', state.settings.sound);
      ctx.logMistake({
        itemId: curCloze.id,
        kind: '◫ Cloze Yazım',
        level: curCloze.level,
        prompt: `${curCloze.before} ____ ${curCloze.after}`,
        userAttempt: cState.clozeTyped,
        correct: curCloze.answer,
        rule: curCloze.note,
      });
    }
    renderClozeView(container, ctx, { rebuild: false });
  });

  const nextCloze = () => {
    cState.clozeIdx = (cState.clozeIdx + 1) % cState.clozeDeck.length;
    setupClozeItem(cState.clozeDeck[cState.clozeIdx]);
    renderClozeView(container, ctx, { rebuild: false });
  };
  container.querySelector('#nextClozeBtn')?.addEventListener('click', nextCloze);
  container.querySelector('#nextClozeSkip')?.addEventListener('click', nextCloze);

  // Trap spotting
  const curTrap = cState.trapDeck[cState.trapIdx];
  container.querySelectorAll('[data-seg]').forEach((segEl) => {
    segEl.addEventListener('click', () => {
      if (cState.trapSolved || !curTrap) return;
      const segIdx = Number(segEl.dataset.seg);
      if (segIdx === curTrap.errorIndex) {
        cState.trapSolved = true;
        cState.combo += 1;
        playSfx(cState.combo >= 3 ? 'combo' : 'success', state.settings.sound);
        const xp = Math.max(10, 22 - cState.trapWrongClicks.length * 4);
        grantXp(xp, { statKey: 'clozeSolved', questKey: 'clozeOrTrap', combo: cState.combo });
      } else {
        if (!cState.trapWrongClicks.includes(segIdx)) cState.trapWrongClicks.push(segIdx);
        cState.combo = 0;
        playSfx('miss', state.settings.sound);
      }
      renderClozeView(container, ctx, { rebuild: false });
    });
  });

  const nextTrap = () => {
    cState.trapIdx = (cState.trapIdx + 1) % cState.trapDeck.length;
    setupTrapItem();
    renderClozeView(container, ctx, { rebuild: false });
  };
  container.querySelector('#nextTrapBtn')?.addEventListener('click', nextTrap);
  container.querySelector('#nextTrapSkip')?.addEventListener('click', nextTrap);
}

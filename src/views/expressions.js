/**
 * Phrasal Verbs, Idioms & Strong Collocations Studio
 * Grounded in British Council & BBC Learning English B1-C1 Frameworks.
 * 2 Modes: 3D Discovery Cards + Context Mini-Quiz
 */
import { EXPRESSIONS_DATA } from '../data/expressions.js';
import { playSfx } from '../engine/audio.js';
import { esc, shuffle, levelBadge } from '../engine/ui.js';

const eState = {
  typeFilter: 'ALL', // 'ALL' | 'phrasal' | 'idiom' | 'collocation'
  mode: 'cards', // 'cards' | 'quiz'
  deck: [],
  idx: 0,
  flipped: false,
  quizOptions: [],
  quizPicked: null,
  combo: 0,
};

const TYPE_LABELS = {
  phrasal: 'Phrasal Verb',
  idiom: 'Deyim (Idiom)',
  collocation: 'Collocation',
};

function setupQuizItem(item) {
  eState.quizPicked = null;
  eState.quizOptions = item ? shuffle([item.en, ...(item.distractors || [])]) : [];
}

export function renderExpressionsView(container, ctx, { rebuild = true } = {}) {
  const { state } = ctx;
  const lvl = state.settings.levelFilter;

  if (rebuild) {
    eState.deck = EXPRESSIONS_DATA.filter((x) => {
      if (lvl !== 'ALL' && x.level !== lvl) return false;
      if (eState.typeFilter !== 'ALL' && x.type !== eState.typeFilter) return false;
      return true;
    });
    eState.idx = 0;
    eState.flipped = false;
    setupQuizItem(eState.deck[0]);
  }

  const toolbarHtml = `
    <div class="mode-toolbar">
      <div class="mode-tabs">
        <button class="mode-tab ${eState.mode === 'cards' ? 'active' : ''}" data-emode="cards">🃏 Kartlarla Keşfet</button>
        <button class="mode-tab ${eState.mode === 'quiz' ? 'active' : ''}" data-emode="quiz">🎯 Bağlam Testi</button>
      </div>

      <div class="filter-group">
        <button class="pill-btn ${eState.typeFilter === 'ALL' ? 'btn-soft' : ''}" data-etype="ALL">Tümü</button>
        <button class="pill-btn ${eState.typeFilter === 'phrasal' ? 'btn-soft' : ''}" data-etype="phrasal">Phrasal Verbs</button>
        <button class="pill-btn ${eState.typeFilter === 'idiom' ? 'btn-soft' : ''}" data-etype="idiom">Deyimler</button>
        <button class="pill-btn ${eState.typeFilter === 'collocation' ? 'btn-soft' : ''}" data-etype="collocation">Collocations</button>
      </div>
    </div>
  `;

  const card = eState.deck[eState.idx];
  if (!card) {
    container.innerHTML = `${toolbarHtml}<div class="panel">Bu filtrede ifade bulunamadı.</div>`;
    bindExprToolbar(container, ctx);
    return;
  }

  const pct = Math.round(((eState.idx + 1) / eState.deck.length) * 100);
  const sessionHtml = `
    <div class="session-bar">
      <span class="small muted" style="font-weight:700;">İfade ${eState.idx + 1} / ${eState.deck.length}</span>
      <div class="session-progress-track"><div class="session-progress-fill" style="width:${pct}%"></div></div>
      ${eState.combo >= 2 ? `<span class="combo-pill">🔥 ${eState.combo}x</span>` : ''}
      <div class="flex-row">
        <button class="btn btn-secondary btn-sm" id="prevExprBtn">←</button>
        <button class="btn btn-secondary btn-sm" id="nextExprBtn">Sonraki →</button>
      </div>
    </div>
  `;

  let body = '';
  if (eState.mode === 'cards') {
    body = `
      <div class="flip-scene dynamic">
        <div class="flip-card ${eState.flipped ? 'is-flipped' : ''}" id="exprFlipCard">
          <div class="flip-face front">
            <div class="card-meta-row">
              <div class="card-meta-left">
                ${levelBadge(card.level)}
                <span class="tag-chip accent">${TYPE_LABELS[card.type]}</span>
              </div>
              <span class="small muted">British Council / BBC Style</span>
            </div>

            <div class="card-center-body">
              <div class="card-direction-label">🇹🇷 TÜRKÇE ANLAM & İPUCU</div>
              <p class="card-main-text">${esc(card.tr)}</p>
              <div class="card-sub-text">“${esc(card.exampleTr)}”</div>
            </div>

            <div class="card-footer-hint">
              <span>Doğal İngilizce kalıbı görmek için karta tıkla</span>
              <span>Kelimesi kelimesine çevirme!</span>
            </div>
          </div>

          <div class="flip-face back">
            <div class="card-meta-row">
              <div class="card-meta-left">
                ${levelBadge(card.level)}
                <span class="tag-chip accent">${TYPE_LABELS[card.type]}</span>
              </div>
              <span class="small muted">British Council / BBC Style</span>
            </div>

            <div class="card-center-body" style="padding:14px 0;">
              <h2 class="card-main-word" style="font-size:2rem;">${esc(card.en)}</h2>
              <div class="card-sub-text" style="font-weight:600;color:var(--primary);">${esc(card.tr)}</div>

              <div class="grammar-insight" style="text-align:left;">
                <div class="flex-between" style="margin-bottom:6px;">
                  <strong class="small muted">DOĞAL CÜMLE ÖRNEĞİ</strong>
                </div>
                <div style="font-family:var(--font-serif);font-size:1.15rem;font-weight:600;">${esc(card.exampleEn)}</div>
                <div class="small muted" style="margin-top:4px;">${esc(card.exampleTr)}</div>
                <div class="trap-callout" style="margin-top:10px;"><strong>💡 Nüans & Kullanım:</strong> ${esc(card.nuance)}</div>
              </div>
            </div>

            <div class="card-footer-hint">
              <span>Öğrendin mi? Sonraki kalıpla devam et (+10 XP)</span>
              <button type="button" class="btn btn-primary btn-sm" id="markExprLearnedBtn">✓ Öğrendim (+10 XP)</button>
            </div>
          </div>
        </div>
      </div>
    `;
  } else {
    const solved = eState.quizPicked !== null;
    const isCorrect = eState.quizPicked === card.en;
    body = `
      <div class="translation-card">
        <div class="card-meta-row">
          <div class="card-meta-left">
            ${levelBadge(card.level)}
            <span class="tag-chip accent">${TYPE_LABELS[card.type]} Testi</span>
          </div>
        </div>

        <div class="prompt-sentence-box">
          <div class="card-direction-label">BU ANLAMA HANGİ DOĞAL İNGİLİZCE KALIP KARŞILIK GELİR?</div>
          <p class="prompt-sentence">${esc(card.tr)}</p>
          <div class="card-sub-text">🇹🇷 “${esc(card.exampleTr)}”</div>
        </div>

        <div class="choice-grid">
          ${eState.quizOptions
            .map((opt, i) => {
              let cls = '';
              if (solved) {
                if (opt === card.en) cls = 'correct';
                else if (opt === eState.quizPicked) cls = 'wrong';
              }
              return `
                <button type="button" class="choice-btn ${cls}" data-eq="${esc(opt)}" ${solved ? 'disabled' : ''}>
                  <span class="kbd">${i + 1}</span>
                  <span>${esc(opt)}</span>
                </button>
              `;
            })
            .join('')}
        </div>

        ${
          solved
            ? `
          <div class="diff-result-panel ${isCorrect ? 'perfect' : 'miss'}">
            <div class="flex-between">
              <strong>${isCorrect ? '✅ Doğru kalıp!' : `❌ Doğrusu: “${esc(card.en)}”`}</strong>
              <button type="button" class="btn btn-primary btn-sm" id="nextExprQuizBtn">Sonraki Soru →</button>
            </div>
            <div class="grammar-insight">
              <div style="font-family:var(--font-serif);font-size:1.1rem;font-weight:600;margin-bottom:4px;">${esc(card.exampleEn)}</div>
              <div class="small muted">${esc(card.nuance)}</div>
            </div>
          </div>
        `
            : ''
        }
      </div>
    `;
  }

  container.innerHTML = `${toolbarHtml}<div class="study-stage">${sessionHtml}${body}</div>`;
  bindExprToolbar(container, ctx);
  bindExprEvents(container, ctx, card);
}

function bindExprToolbar(container, ctx) {
  container.querySelectorAll('[data-emode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      eState.mode = btn.dataset.emode;
      eState.flipped = false;
      setupQuizItem(eState.deck[eState.idx]);
      renderExpressionsView(container, ctx, { rebuild: false });
    });
  });

  container.querySelectorAll('[data-etype]').forEach((btn) => {
    btn.addEventListener('click', () => {
      eState.typeFilter = btn.dataset.etype;
      renderExpressionsView(container, ctx, { rebuild: true });
    });
  });
}

function bindExprEvents(container, ctx, card) {
  const { state, grantXp } = ctx;

  const move = (delta) => {
    eState.idx = (eState.idx + delta + eState.deck.length) % eState.deck.length;
    eState.flipped = false;
    setupQuizItem(eState.deck[eState.idx]);
    renderExpressionsView(container, ctx, { rebuild: false });
  };

  container.querySelector('#prevExprBtn')?.addEventListener('click', () => move(-1));
  container.querySelector('#nextExprBtn')?.addEventListener('click', () => move(1));
  container.querySelector('#nextExprQuizBtn')?.addEventListener('click', () => move(1));

  container.querySelector('#exprFlipCard')?.addEventListener('click', (e) => {
    if (e.target.closest('#markExprLearnedBtn')) return;
    eState.flipped = !eState.flipped;
    playSfx('flip', state.settings.sound);
    renderExpressionsView(container, ctx, { rebuild: false });
  });

  container.querySelector('#markExprLearnedBtn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    playSfx('success', state.settings.sound);
    grantXp(10, { statKey: 'expressionsPracticed' });
    move(1);
  });

  container.querySelectorAll('[data-eq]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (eState.quizPicked !== null) return;
      eState.quizPicked = btn.dataset.eq;
      if (eState.quizPicked === card.en) {
        eState.combo += 1;
        playSfx(eState.combo >= 3 ? 'combo' : 'success', state.settings.sound);
        grantXp(16, { statKey: 'expressionsPracticed', combo: eState.combo });
      } else {
        eState.combo = 0;
        playSfx('miss', state.settings.sound);
      }
      renderExpressionsView(container, ctx, { rebuild: false });
    });
  });
}

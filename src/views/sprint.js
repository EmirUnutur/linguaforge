/**
 * Interleaved 10-Question Mixed Sprint (Bjork & Bjork Desirable Difficulty / Interleaving)
 * Mixes Cloze, Idiom/Phrasal Verb, Vocab Meaning, and Turkish-Trap Error Spotting into
 * one high-energy 10-question sprint so the brain constantly discriminates across contexts!
 */
import { CLOZE_DATA } from '../data/cloze.js';
import { EXPRESSIONS_DATA, ERROR_SPOTTING_DATA } from '../data/expressions.js';
import { playSfx } from '../engine/audio.js';
import { esc, shuffle, levelBadge } from '../engine/ui.js';

const spState = {
  questions: [],
  idx: 0,
  correctCount: 0,
  picked: null,
  done: false,
};

function buildInterleavedSprint(allVocab, levelFilter) {
  const matchLvl = (x) => levelFilter === 'ALL' || x.level === levelFilter;

  const clozeItems = shuffle(CLOZE_DATA.filter(matchLvl))
    .slice(0, 3)
    .map((c) => ({
      type: 'cloze',
      badge: '◫ Bağlam (Cloze)',
      level: c.level,
      itemId: c.id,
      prompt: `${c.before} ________ ${c.after}`,
      sub: `🇹🇷 ${c.trClue}`,
      options: shuffle(c.options),
      answer: c.answer,
      explanation: c.note,
    }));

  const exprItems = shuffle(EXPRESSIONS_DATA.filter(matchLvl))
    .slice(0, 3)
    .map((e) => ({
      type: 'expr',
      badge: '✦ Deyim / Kalıp',
      level: e.level,
      itemId: e.id,
      prompt: `“${e.tr}” anlamına gelen doğal İngilizce ifade hangisidir?`,
      sub: `🇹🇷 ${e.exampleTr}`,
      options: shuffle([e.en, ...e.distractors]),
      answer: e.en,
      explanation: `${e.exampleEn} — ${e.nuance}`,
    }));

  const vocabPool = shuffle(allVocab.filter(matchLvl));
  const vocabItems = vocabPool.slice(0, 2).map((w) => {
    const distractors = shuffle(allVocab.filter((o) => o.id !== w.id && o.level === w.level))
      .slice(0, 3)
      .map((o) => o.word);
    return {
      type: 'vocab',
      badge: '❖ Kelime (Oxford 5000)',
      level: w.level,
      itemId: w.id,
      prompt: `${w.tr} (${w.pos})`,
      sub: w.enDef,
      options: shuffle([w.word, ...distractors]),
      answer: w.word,
      explanation: `Örnek: ${w.exampleEn}`,
    };
  });

  const trapItems = shuffle(ERROR_SPOTTING_DATA.filter(matchLvl))
    .slice(0, 2)
    .map((t) => {
      const wrongSeg = t.segments[t.errorIndex];
      const otherSegs = shuffle(t.segments.filter((_, idx) => idx !== t.errorIndex)).slice(0, 3);
      return {
        type: 'trap',
        badge: '🎯 Türkçe Tuzak Avı',
        level: t.level,
        itemId: t.id,
        prompt: `Hangi bölümde hata var? → “${t.segments.join(' ')}”`,
        sub: `Kategori: ${t.category}`,
        options: shuffle([wrongSeg, ...otherSegs]),
        answer: wrongSeg,
        explanation: `Doğrusu: "${t.fix}". ${t.explanation}`,
      };
    });

  return shuffle([...clozeItems, ...exprItems, ...vocabItems, ...trapItems]).slice(0, 10);
}

export function startSprintSession(allVocab, levelFilter) {
  spState.questions = buildInterleavedSprint(allVocab, levelFilter);
  spState.idx = 0;
  spState.correctCount = 0;
  spState.picked = null;
  spState.done = false;
}

export function renderSprintView(container, ctx, { fresh = false } = {}) {
  const { state, allVocab, navigate, grantXp, logMistake } = ctx;
  if (fresh || !spState.questions.length) {
    startSprintSession(allVocab, state.settings.levelFilter);
  }

  if (spState.done) {
    const pct = Math.round((spState.correctCount / spState.questions.length) * 100);
    container.innerHTML = `
      <div class="study-stage">
        <div class="panel" style="text-align:center;padding:38px 24px;">
          <div style="font-size:2.8rem;margin-bottom:8px;">${pct >= 80 ? '🏆' : pct >= 50 ? '⚡' : '💪'}</div>
          <h2 style="font-family:var(--font-serif);margin:0 0 8px;">Karma Sprint Tamamlandı!</h2>
          <p class="muted" style="margin:0 0 18px;">
            <strong>${spState.correctCount} / ${spState.questions.length}</strong> doğru (%${pct} isabet) · Yanlış yaptığın sorular otomatik olarak <strong>Hata Defterine</strong> kaydedildi.
          </p>
          <div class="flex-row" style="justify-content:center;">
            <button type="button" class="btn btn-primary" id="sprintReplayBtn">⚡ Yeni 10 Soruyla Sprint</button>
            <button type="button" class="btn btn-secondary" id="sprintToErrorsBtn">📓 Hata Defterine Bak</button>
            <button type="button" class="btn btn-soft" id="sprintBackDashBtn">← Ana Panele Dön</button>
          </div>
        </div>
      </div>
    `;
    container.querySelector('#sprintReplayBtn')?.addEventListener('click', () => renderSprintView(container, ctx, { fresh: true }));
    container.querySelector('#sprintToErrorsBtn')?.addEventListener('click', () => navigate('studio'));
    container.querySelector('#sprintBackDashBtn')?.addEventListener('click', () => navigate('dashboard'));
    return;
  }

  const q = spState.questions[spState.idx];
  const pct = Math.round(((spState.idx + 1) / spState.questions.length) * 100);
  const solved = spState.picked !== null;
  const isCorrect = spState.picked === q.answer;

  container.innerHTML = `
    <div class="study-stage">
      <div class="session-bar">
        <span class="small muted" style="font-weight:700;">⚡ Karma Sprint ${spState.idx + 1} / ${spState.questions.length}</span>
        <div class="session-progress-track"><div class="session-progress-fill" style="width:${pct}%"></div></div>
        <span class="tag-chip accent">Skor: ${spState.correctCount}</span>
      </div>

      <div class="translation-card">
        <div class="card-meta-row">
          <div class="card-meta-left">
            ${levelBadge(q.level)}
            <span class="tag-chip accent">${esc(q.badge)}</span>
          </div>
          <span class="small muted">Interleaving · Karışık Beyin Egzersizi</span>
        </div>

        <div class="prompt-sentence-box">
          <p class="prompt-sentence" style="font-size:1.38rem;">${esc(q.prompt)}</p>
          <div class="card-sub-text">${esc(q.sub)}</div>
        </div>

        <div class="choice-grid">
          ${q.options
            .map((opt, i) => {
              let cls = '';
              if (solved) {
                if (opt === q.answer) cls = 'correct';
                else if (opt === spState.picked) cls = 'wrong';
              }
              return `
                <button type="button" class="choice-btn ${cls}" data-sp-opt="${esc(opt)}" ${solved ? 'disabled' : ''}>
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
              <strong>${isCorrect ? '✅ Doğru!' : `❌ Doğru cevap: “${esc(q.answer)}” (Hata Defterine kaydedildi)`}</strong>
              <button type="button" class="btn btn-primary btn-sm" id="sprintNextBtn">
                ${spState.idx + 1 < spState.questions.length ? 'Sonraki Soru →' : 'Sonucu Gör 🏆'}
              </button>
            </div>
            <div class="grammar-insight">${esc(q.explanation)}</div>
          </div>
        `
            : ''
        }
      </div>
    </div>
  `;

  container.querySelectorAll('[data-sp-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (spState.picked !== null) return;
      spState.picked = btn.dataset.spOpt;
      if (spState.picked === q.answer) {
        spState.correctCount += 1;
        playSfx('success', state.settings.sound);
      } else {
        playSfx('miss', state.settings.sound);
        logMistake({
          itemId: q.itemId,
          kind: q.badge,
          level: q.level,
          prompt: q.prompt,
          userAttempt: spState.picked,
          correct: q.answer,
          rule: q.explanation,
        });
      }
      renderSprintView(container, ctx, { fresh: false });
    });
  });

  container.querySelector('#sprintNextBtn')?.addEventListener('click', () => {
    if (spState.idx + 1 < spState.questions.length) {
      spState.idx += 1;
      spState.picked = null;
      renderSprintView(container, ctx, { fresh: false });
    } else {
      spState.done = true;
      const earned = 25 + spState.correctCount * 5;
      playSfx('combo', state.settings.sound);
      grantXp(earned, { statKey: 'sprintsCompleted', questKey: 'clozeOrTrap' });
      renderSprintView(container, ctx, { fresh: false });
    }
  });
}

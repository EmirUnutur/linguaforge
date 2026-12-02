/**
 * 3–8. Sınıf Ders Stüdyosu — Bölüm 3: 🎲 Oyunlar & Alıştırma
 * 3 etkileşimli alıştırma modunu tek temiz çatı altında birleştirir:
 *   1) 🎲 Kutu Oyunu (Gizemli kutu açma & sürpriz yıldız)
 *   2) 🧩 Cümle Tahtası (Dokunmatik kelime bloklarıyla cümle kurma)
 *   3) ✏️ Sıralı Test (Çoktan seçmeli + anlık kural açıklaması)
 */
import { evaluateTranslation } from '../engine/evaluator.js';
import { playSfx } from '../engine/audio.js';
import { esc, shuffle } from '../engine/ui.js';

const practiceUi = {
  subMode: 'boxes', // 'boxes' | 'builder' | 'list'
  // Mystery boxes & Quiz state
  boxRewards: {},
  activeBoxId: null,
  quizIdx: 0,
  quizPicked: null,
  quizShowRule: false,
  // Sentence builder state
  builderDeck: [],
  builderIdx: 0,
  builderPool: [],
  builderPlaced: [],
  builderEval: null,
};

function setupBuilderCard(card) {
  practiceUi.builderEval = null;
  if (!card) {
    practiceUi.builderPool = [];
    practiceUi.builderPlaced = [];
    return;
  }
  const tokens = card.en.trim().split(/\s+/);
  practiceUi.builderPool = shuffle(tokens.map((text, i) => ({ id: `${card.id}-${i}`, text })));
  practiceUi.builderPlaced = [];
}

function ensureBoxRewards(band) {
  band.exercises.forEach((ex, i) => {
    if (!practiceUi.boxRewards[ex.id]) {
      practiceUi.boxRewards[ex.id] = i % 5 === 4 ? 3 : i % 2 === 1 ? 2 : 1;
    }
  });
}

export function rebuildPracticeDecks(band, student, filterByUnit) {
  ensureBoxRewards(band);
  practiceUi.activeBoxId = null;
  practiceUi.quizIdx = 0;
  practiceUi.quizPicked = null;
  practiceUi.quizShowRule = false;

  practiceUi.builderDeck = filterByUnit(band.builders, student);
  practiceUi.builderIdx = 0;
  setupBuilderCard(practiceUi.builderDeck[0]);
}

export function setPracticeSubMode(mode) {
  if (['boxes', 'builder', 'list'].includes(mode)) {
    practiceUi.subMode = mode;
  }
}

export function renderPracticeTab({ band, student, filterByUnit }) {
  const exList = filterByUnit(band.exercises, student);
  const solvedCount = exList.filter((x) => student.solvedExerciseIds.includes(x.id)).length;

  const subStrip = `
    <div class="lesson-substrip">
      <div class="flex-row" style="gap:6px;">
        <button type="button" class="pill-btn ${practiceUi.subMode === 'boxes' ? 'btn-soft' : ''}" data-psub="boxes">🎲 Kutu Oyunu</button>
        <button type="button" class="pill-btn ${practiceUi.subMode === 'builder' ? 'btn-soft' : ''}" data-psub="builder">🧩 Cümle Tahtası</button>
        <button type="button" class="pill-btn ${practiceUi.subMode === 'list' ? 'btn-soft' : ''}" data-psub="list">✏️ Sıralı Test</button>
      </div>
      <span class="tag-chip accent" style="font-variant-numeric:tabular-nums;">Çözülen: ${solvedCount} / ${exList.length}</span>
    </div>
  `;

  if (practiceUi.subMode === 'builder') {
    return `${subStrip}${renderBuilderStage(band)}`;
  }

  if (!exList.length) {
    return `${subStrip}<div class="panel">Bu filtrede alıştırma bulunamadı.</div>`;
  }

  if (practiceUi.subMode === 'boxes') {
    const activeEx = exList.find((x) => x.id === practiceUi.activeBoxId) || null;
    return `
      ${subStrip}
      <div class="study-stage">
        ${
          activeEx
            ? renderExerciseCard(activeEx, band, {
                rewardStars: practiceUi.boxRewards[activeEx.id] || 1,
                isBoxModal: true,
              })
            : `
          <div class="panel">
            <div class="panel-header">
              <div>
                <h3 class="panel-title">🎲 Gizemli Kutu Oyunu — Bir Kutu Seç!</h3>
                <span class="small muted">Her kutunun arkasında ${esc(band.shortLabel)} seviyesinde bir soru ve sürpriz ⭐ yıldız ödülü saklı.</span>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" id="resetBoxesBtn">↻ Yenile</button>
            </div>

            <div class="mystery-box-grid">
              ${exList
                .map((ex, i) => {
                  const solved = student.solvedExerciseIds.includes(ex.id);
                  const reward = practiceUi.boxRewards[ex.id] || 1;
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

  const item = exList[practiceUi.quizIdx % exList.length];
  return `
    ${subStrip}
    <div class="study-stage">
      <div class="session-bar">
        <span class="small muted" style="font-weight:700;font-variant-numeric:tabular-nums;">Soru ${(practiceUi.quizIdx % exList.length) + 1} / ${exList.length}</span>
        <div class="session-progress-track"><div class="session-progress-fill" style="width:${Math.round((((practiceUi.quizIdx % exList.length) + 1) / exList.length) * 100)}%"></div></div>
        <button type="button" class="btn btn-secondary btn-sm" id="tQuizNextBtn">Sonraki →</button>
      </div>
      ${renderExerciseCard(item, band, { rewardStars: 1, isBoxModal: false })}
    </div>
  `;
}

function renderExerciseCard(item, band, { rewardStars, isBoxModal }) {
  const unitObj = band.units.find((u) => u.id === item.unitId);
  const answered = practiceUi.quizPicked !== null;
  const isCorrect = practiceUi.quizPicked === item.answer;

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
              else if (opt === practiceUi.quizPicked) cls = 'wrong';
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
            ${practiceUi.quizShowRule ? '🙈 İpucunu Gizle' : '💡 İpucu Göster'}
          </button>
        </div>
        ${practiceUi.quizShowRule ? `<div class="hint-box"><strong>İpucu:</strong> ${esc(item.rule)}</div>` : ''}
      `
      }
    </div>
  `;
}

function renderBuilderStage(band) {
  const total = practiceUi.builderDeck.length;
  const card = practiceUi.builderDeck[practiceUi.builderIdx];
  if (!card) return `<div class="panel">Bu filtrede cümle tahtası kartı bulunamadı.</div>`;

  const pct = Math.round(((practiceUi.builderIdx + 1) / total) * 100);
  const unitObj = band.units.find((u) => u.id === card.unitId);

  return `
    <div class="study-stage">
      <div class="session-bar">
        <span class="small muted" style="font-weight:700;font-variant-numeric:tabular-nums;">Cümle Tahtası ${practiceUi.builderIdx + 1} / ${total}</span>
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

        <div class="tile-dropzone">
          ${
            practiceUi.builderPlaced.length
              ? practiceUi.builderPlaced
                  .map((t, i) => `<button type="button" class="word-tile placed" data-tb-remove="${i}">${esc(t.text)}</button>`)
                  .join('')
              : '<span class="muted small">Aşağıdaki kelime kartlarına sırayla dokun...</span>'
          }
        </div>

        <div class="tile-bank">
          ${practiceUi.builderPool
            .map((t, i) => `<button type="button" class="word-tile" data-tb-pick="${i}">${esc(t.text)}</button>`)
            .join('')}
        </div>

        <div class="flex-between mt-18">
          <div class="flex-row">
            <button type="button" class="btn btn-secondary btn-sm" id="tBuilderClearBtn">↺ Sıfırla</button>
            ${
              !practiceUi.builderEval
                ? `<button type="button" class="btn btn-soft btn-sm" id="tBuilderAssistBtn">💡 Sonraki Kelimeyi Koy</button>`
                : ''
            }
          </div>
          ${
            !practiceUi.builderEval
              ? `<button type="button" class="btn btn-primary" id="tBuilderCheckBtn" ${practiceUi.builderPlaced.length === 0 ? 'disabled' : ''}>Kontrol Et (+2 ⭐)</button>`
              : `<button type="button" class="btn btn-primary" id="tBuilderNextBtn">Sonraki Cümle →</button>`
          }
        </div>

        ${
          practiceUi.builderEval
            ? `
          <div class="diff-result-panel ${practiceUi.builderEval.tier}">
            <div class="diff-header">
              <strong>${practiceUi.builderEval.score >= 95 ? '🎉 Harika! Tam doğru dizilim (+2 ⭐)' : '💡 Doğru sıraya birlikte bakalım:'}</strong>
              <span class="diff-score-badge">%${practiceUi.builderEval.score}</span>
            </div>
            <div style="font-family:var(--font-serif);font-size:1.25rem;font-weight:700;margin:8px 0;">${esc(card.en)}</div>
            <div class="grammar-insight"><strong>🖍️ Kural:</strong> ${esc(card.tip)}</div>
          </div>
        `
            : ''
        }
      </div>
    </div>
  `;
}

export function bindPracticeTabEvents({
  container,
  band,
  student,
  store,
  soundEnabled,
  saveTeacherStore,
  filterByUnit,
  notify,
  rerender,
}) {
  container.querySelectorAll('[data-psub]').forEach((btn) => {
    btn.addEventListener('click', () => {
      practiceUi.subMode = btn.dataset.psub;
      practiceUi.activeBoxId = null;
      practiceUi.quizPicked = null;
      practiceUi.quizShowRule = false;
      playSfx('click', soundEnabled);
      rerender(false);
    });
  });

  // Mystery Boxes & Sequential Quiz
  container.querySelectorAll('[data-open-box]').forEach((btn) => {
    btn.addEventListener('click', () => {
      practiceUi.activeBoxId = btn.dataset.openBox;
      practiceUi.quizPicked = null;
      practiceUi.quizShowRule = false;
      playSfx('flip', soundEnabled);
      rerender(false);
    });
  });

  container.querySelector('#resetBoxesBtn')?.addEventListener('click', () => {
    const ids = new Set(filterByUnit(band.exercises, student).map((e) => e.id));
    student.solvedExerciseIds = student.solvedExerciseIds.filter((id) => !ids.has(id));
    saveTeacherStore(store);
    playSfx('click', soundEnabled);
    notify('🎲 Tüm kutular yeni oyun için sıfırlandı!');
    rerender(false);
  });

  const closeBox = () => {
    practiceUi.activeBoxId = null;
    practiceUi.quizPicked = null;
    practiceUi.quizShowRule = false;
    rerender(false);
  };
  container.querySelector('#backToBoxesBtn')?.addEventListener('click', closeBox);
  container.querySelector('#backToBoxesDoneBtn')?.addEventListener('click', closeBox);

  const nextSeqQuiz = () => {
    const list = filterByUnit(band.exercises, student);
    if (!list.length) return;
    practiceUi.quizIdx = (practiceUi.quizIdx + 1) % list.length;
    practiceUi.quizPicked = null;
    practiceUi.quizShowRule = false;
    rerender(false);
  };
  container.querySelector('#tQuizNextBtn')?.addEventListener('click', nextSeqQuiz);
  container.querySelector('#tQuizNextDoneBtn')?.addEventListener('click', nextSeqQuiz);

  container.querySelector('#tToggleRuleHintBtn')?.addEventListener('click', () => {
    practiceUi.quizShowRule = !practiceUi.quizShowRule;
    rerender(false);
  });

  container.querySelectorAll('[data-tq-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (practiceUi.quizPicked !== null) return;
      const list = filterByUnit(band.exercises, student);
      const item = practiceUi.subMode === 'boxes' ? list.find((x) => x.id === practiceUi.activeBoxId) : list[practiceUi.quizIdx % list.length];
      if (!item) return;

      practiceUi.quizPicked = btn.dataset.tqOpt;
      const isRight = practiceUi.quizPicked === item.answer;
      const reward = practiceUi.subMode === 'boxes' ? practiceUi.boxRewards[item.id] || 1 : 1;

      if (isRight) {
        if (!student.solvedExerciseIds.includes(item.id)) student.solvedExerciseIds.push(item.id);
        student.stars += reward;
        saveTeacherStore(store);
        playSfx(reward >= 2 ? 'combo' : 'success', soundEnabled);
        notify(`⭐ Doğru! +${reward} Yıldız`, 'xp');
      } else {
        playSfx('miss', soundEnabled);
      }
      rerender(false);
    });
  });

  // Sentence Builder
  const curBuilder = practiceUi.builderDeck[practiceUi.builderIdx];
  container.querySelectorAll('[data-tb-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (practiceUi.builderEval) return;
      const i = Number(btn.dataset.tbPick);
      const [item] = practiceUi.builderPool.splice(i, 1);
      if (item) practiceUi.builderPlaced.push(item);
      playSfx('click', soundEnabled);
      rerender(false);
    });
  });

  container.querySelectorAll('[data-tb-remove]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (practiceUi.builderEval) return;
      const i = Number(btn.dataset.tbRemove);
      const [item] = practiceUi.builderPlaced.splice(i, 1);
      if (item) practiceUi.builderPool.push(item);
      playSfx('click', soundEnabled);
      rerender(false);
    });
  });

  container.querySelector('#tBuilderClearBtn')?.addEventListener('click', () => {
    setupBuilderCard(curBuilder);
    rerender(false);
  });

  container.querySelector('#tBuilderAssistBtn')?.addEventListener('click', () => {
    if (!curBuilder || practiceUi.builderEval) return;
    const expectedTokens = curBuilder.en.trim().split(/\s+/);
    const nextPos = practiceUi.builderPlaced.length;
    if (nextPos >= expectedTokens.length) return;
    const want = expectedTokens[nextPos].toLowerCase();
    const poolIdx = practiceUi.builderPool.findIndex((t) => t.text.toLowerCase() === want);
    if (poolIdx >= 0) {
      const [item] = practiceUi.builderPool.splice(poolIdx, 1);
      practiceUi.builderPlaced.push(item);
      playSfx('click', soundEnabled);
      rerender(false);
    } else {
      notify('💡 Önce yanlış sıradaki kelimeyi çıkarıp tekrar dene.');
    }
  });

  container.querySelector('#tBuilderCheckBtn')?.addEventListener('click', () => {
    if (!curBuilder) return;
    const built = practiceUi.builderPlaced.map((t) => t.text).join(' ');
    const ev = evaluateTranslation(built, curBuilder.en);
    practiceUi.builderEval = ev;
    if (ev.score >= 95) {
      if (!student.solvedBuilderIds.includes(curBuilder.id)) student.solvedBuilderIds.push(curBuilder.id);
      student.stars += 2;
      saveTeacherStore(store);
      playSfx('combo', soundEnabled);
      notify('⭐ Kusursuz cümle! +2 Yıldız', 'xp');
    } else {
      playSfx('miss', soundEnabled);
    }
    rerender(false);
  });

  const nextBuilder = () => {
    if (!practiceUi.builderDeck.length) return;
    practiceUi.builderIdx = (practiceUi.builderIdx + 1) % practiceUi.builderDeck.length;
    setupBuilderCard(practiceUi.builderDeck[practiceUi.builderIdx]);
    rerender(false);
  };
  container.querySelector('#tBuilderNextBtn')?.addEventListener('click', nextBuilder);
  container.querySelector('#tNextBuilderSkip')?.addEventListener('click', nextBuilder);
}

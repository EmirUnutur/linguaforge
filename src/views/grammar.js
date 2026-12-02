/**
 * 📐 Dilbilgisi Stüdyosu (Grammar Studio — A1 → B1 · 18 Kapsamlı Konu)
 * Hem 3–8. Sınıf Ders Stüdyosundan hem B1–C1 alanından tek dokunuşla erişilebilir.
 * Her konuda 3 etkileşimli sekme:
 *   1) 📖 Detaylı Anlatım (Konu özeti, anahtar kelimeler, renkli yapı blokları, çekim tablosu,
 *      4–5 temel kural, 3 sık yapılan hata ❌→✅, 5 çift dilli örnek cümle)
 *   2) ✏️ Alıştırmalar (6 çoktan seçmeli soru + anlık kural açıklaması)
 *   3) 🛠️ Dönüştür & Düzelt (3 aktif cümle dönüştürme / hata düzeltme görevi)
 * Not: Tamamen öğrenci odaklıdır. Seslendirme (TTS) içermez.
 */
import { GRAMMAR_TOPICS, getGrammarTopic } from '../data/grammarData.js';
import { evaluateTranslation } from '../engine/evaluator.js';
import { playSfx } from '../engine/audio.js';
import { esc } from '../engine/ui.js';

const GRAMMAR_STORAGE_KEY = 'linguaforge_grammar_v1';

function loadGrammarProgress() {
  try {
    const raw = localStorage.getItem(GRAMMAR_STORAGE_KEY);
    if (!raw) return { solvedEx: [], solvedTr: [] };
    const p = JSON.parse(raw);
    return {
      solvedEx: Array.isArray(p.solvedEx) ? p.solvedEx : [],
      solvedTr: Array.isArray(p.solvedTr) ? p.solvedTr : [],
    };
  } catch {
    return { solvedEx: [], solvedTr: [] };
  }
}

function saveGrammarProgress(prog) {
  try {
    localStorage.setItem(GRAMMAR_STORAGE_KEY, JSON.stringify(prog));
  } catch {
    // ignore storage quota
  }
}

const gProgress = loadGrammarProgress();

const gUi = {
  levelFilter: 'ALL', // 'ALL' | 'A1' | 'A2' | 'B1'
  activeTopicId: null, // null = Topic Catalog Grid, string = Topic Detail Workshop
  detailTab: 'learn', // 'learn' | 'exercises' | 'transform'
  hideTr: false,
  revealedTr: new Set(),
  hideMistakeFix: true,
  revealedMistakes: new Set(),
  // Exercise state
  exIdx: 0,
  exPicked: null,
  // Transform state
  trIdx: 0,
  trInput: '',
  trEval: null,
  trHintShown: false,
};

export function setGrammarPresetLevel(cefr) {
  if (cefr && ['A1', 'A2', 'B1'].includes(cefr.replace('+', ''))) {
    gUi.levelFilter = cefr.replace('+', '');
  } else {
    gUi.levelFilter = 'ALL';
  }
}

export function openGrammarTopicById(topicId) {
  const found = getGrammarTopic(topicId);
  if (found) {
    gUi.activeTopicId = found.id;
    gUi.detailTab = 'learn';
    gUi.exIdx = 0;
    gUi.exPicked = null;
    gUi.trIdx = 0;
    gUi.trInput = '';
    gUi.trEval = null;
    gUi.trHintShown = false;
  }
}

function renderGrammarSyntaxBlocks(pattern = '') {
  const tokens = pattern
    .split(/(\s*\+\s*|\s*→\s*|\s*·\s*|\s+\/\s+)/)
    .map((t) => t.trim())
    .filter(Boolean);

  let idx = 0;
  return `
    <div class="syntax-block-row compact-blocks">
      ${tokens
        .map((tok) => {
          if (tok === '+' || tok === '→' || tok === '·' || tok === '/') {
            return `<span class="syntax-op ${tok === '/' ? 'syntax-or' : ''}" aria-hidden="true">${esc(tok === '/' ? 'veya' : tok)}</span>`;
          }
          const cls = `slot-${idx % 4}`;
          idx += 1;
          return `<span class="syntax-block ${cls}">${esc(tok)}</span>`;
        })
        .join('')}
    </div>
  `;
}

function levelBadgeClass(level) {
  if (level === 'A1') return 'level-B1';
  if (level === 'A2') return 'level-B2';
  return 'level-C1';
}

export function renderGrammarView(container, ctx, { onAwardReward = null } = {}) {
  const filteredTopics = GRAMMAR_TOPICS.filter((t) => gUi.levelFilter === 'ALL' || t.level === gUi.levelFilter);
  const totalDrills = GRAMMAR_TOPICS.reduce((sum, t) => sum + t.exercises.length + t.transforms.length, 0);
  const totalSolved = gProgress.solvedEx.length + gProgress.solvedTr.length;

  if (!gUi.activeTopicId) {
    container.innerHTML = renderCatalogView(filteredTopics, totalSolved, totalDrills);
    bindCatalogEvents(container, ctx, onAwardReward);
    return;
  }

  const topic = getGrammarTopic(gUi.activeTopicId) || GRAMMAR_TOPICS[0];
  gUi.activeTopicId = topic.id;

  const tExSolved = topic.exercises.filter((e) => gProgress.solvedEx.includes(e.id)).length;
  const tTrSolved = topic.transforms.filter((t) => gProgress.solvedTr.includes(t.id)).length;

  container.innerHTML = `
    <div class="grammar-studio-wrap">
      <!-- Topic Top Navigation Bar -->
      <div class="lesson-substrip">
        <div class="flex-row" style="gap:8px;">
          <button type="button" class="btn btn-secondary btn-sm" id="grBackCatalogBtn">← Tüm Konular (${GRAMMAR_TOPICS.length})</button>
          <span class="level-badge ${levelBadgeClass(topic.level)}">${esc(topic.level)}</span>
          <span class="tag-chip">${esc(topic.gradeHint)}</span>
        </div>

        <div class="flex-row" style="gap:6px;">
          <button type="button" class="icon-btn compact-step" id="grPrevTopicBtn" title="Önceki dilbilgisi konusu" aria-label="Önceki konu">◀</button>
          <button type="button" class="icon-btn compact-step" id="grNextTopicBtn" title="Sonraki dilbilgisi konusu" aria-label="Sonraki konu">▶</button>
        </div>
      </div>

      <!-- Topic Hero & 3 Workshop Tabs -->
      <section class="panel mb-16 grammar-topic-header">
        <div class="flex-between" style="gap:12px;margin-bottom:14px;">
          <div class="flex-row" style="gap:14px;align-items:center;">
            <div class="vocab-medallion sm tone-noun" aria-hidden="true">${topic.emoji}</div>
            <div>
              <h2 style="font-family:var(--font-serif);font-size:clamp(1.35rem, 2.6vw, 1.8rem);margin:0;line-height:1.2;">${esc(topic.title)}</h2>
              <div style="font-weight:700;color:var(--primary);margin-top:2px;">${esc(topic.trTitle)}</div>
            </div>
          </div>
          <span class="tag-chip accent" style="font-variant-numeric:tabular-nums;">
            ✅ ${tExSolved + tTrSolved} / ${topic.exercises.length + topic.transforms.length} tamamlandı
          </span>
        </div>

        <div class="flex-between" style="gap:10px;padding-top:12px;border-top:1px solid var(--border);">
          <div class="flex-row" style="gap:6px;" role="tablist">
            <button type="button" class="pill-btn ${gUi.detailTab === 'learn' ? 'btn-soft' : ''}" data-grtab="learn">📖 Detaylı Anlatım</button>
            <button type="button" class="pill-btn ${gUi.detailTab === 'exercises' ? 'btn-soft' : ''}" data-grtab="exercises">✏️ Alıştırmalar (${tExSolved}/${topic.exercises.length})</button>
            <button type="button" class="pill-btn ${gUi.detailTab === 'transform' ? 'btn-soft' : ''}" data-grtab="transform">🛠️ Dönüştür & Düzelt (${tTrSolved}/${topic.transforms.length})</button>
          </div>

          ${
            gUi.detailTab === 'learn'
              ? `<button type="button" class="pill-btn ${gUi.hideTr ? 'btn-soft' : ''}" id="grToggleHideTrBtn">
                   ${gUi.hideTr ? '🙈 Türkçeler Gizli' : '🙈 Türkçeleri Gizle'}
                 </button>`
              : ''
          }
        </div>
      </section>

      <!-- Active Tab Body -->
      ${
        gUi.detailTab === 'learn'
          ? renderLearnTab(topic)
          : gUi.detailTab === 'exercises'
          ? renderExercisesTab(topic)
          : renderTransformTab(topic)
      }
    </div>
  `;

  bindTopicEvents(container, ctx, topic, onAwardReward);
}

/* ==================== CATALOG VIEW (18 TOPICS) ==================== */
function renderCatalogView(topics, totalSolved, totalDrills) {
  const a1Count = GRAMMAR_TOPICS.filter((t) => t.level === 'A1').length;
  const a2Count = GRAMMAR_TOPICS.filter((t) => t.level === 'A2').length;
  const b1Count = GRAMMAR_TOPICS.filter((t) => t.level === 'B1').length;

  return `
    <div class="grammar-studio-wrap">
      <div class="lesson-substrip">
        <div class="flex-row" style="gap:6px;" role="tablist" aria-label="Dilbilgisi seviye filtresi">
          <button type="button" class="pill-btn ${gUi.levelFilter === 'ALL' ? 'btn-soft' : ''}" data-grlvl="ALL">Tümü (${GRAMMAR_TOPICS.length})</button>
          <button type="button" class="pill-btn ${gUi.levelFilter === 'A1' ? 'btn-soft' : ''}" data-grlvl="A1">A1 · 3–4. Sınıf (${a1Count})</button>
          <button type="button" class="pill-btn ${gUi.levelFilter === 'A2' ? 'btn-soft' : ''}" data-grlvl="A2">A2 · 5–6. Sınıf (${a2Count})</button>
          <button type="button" class="pill-btn ${gUi.levelFilter === 'B1' ? 'btn-soft' : ''}" data-grlvl="B1">B1 · 7–8. Sınıf (${b1Count})</button>
        </div>
        <span class="tag-chip accent" style="font-variant-numeric:tabular-nums;">📐 ${totalSolved} / ${totalDrills} alıştırma çözüldü</span>
      </div>

      <div class="grammar-catalog-grid">
        ${topics
          .map((t) => {
            const done =
              t.exercises.filter((e) => gProgress.solvedEx.includes(e.id)).length +
              t.transforms.filter((tr) => gProgress.solvedTr.includes(tr.id)).length;
            const total = t.exercises.length + t.transforms.length;
            const pct = total ? Math.round((done / total) * 100) : 0;
            return `
              <button type="button" class="grammar-topic-card" data-open-grtopic="${esc(t.id)}">
                <div class="flex-between" style="width:100%;margin-bottom:8px;">
                  <div class="flex-row" style="gap:6px;">
                    <span class="level-badge ${levelBadgeClass(t.level)}">${esc(t.level)}</span>
                    <span class="tag-chip">${esc(t.gradeHint)}</span>
                  </div>
                  <span style="font-size:1.55rem;" aria-hidden="true">${t.emoji}</span>
                </div>
                <div class="grammar-topic-en">${esc(t.title)}</div>
                <div class="grammar-topic-tr">${esc(t.trTitle)}</div>
                <p class="small muted" style="margin:6px 0 10px;line-height:1.5;">${esc(t.summary)}</p>
                <div class="unit-mini-progress" style="margin-top:auto;width:100%;">
                  <div class="unit-mini-bar"><div style="width:${pct}%"></div></div>
                  <span>${done}/${total}</span>
                </div>
              </button>
            `;
          })
          .join('')}
      </div>
    </div>
  `;
}

/* ==================== TAB 1: DETAILED EXPLANATION ==================== */
function renderLearnTab(topic) {
  return `
    <div style="display:flex;flex-direction:column;gap:16px;">
      <!-- Summary & Cue Keywords -->
      <section class="panel">
        <div class="slide-kicker" style="margin-bottom:6px;">📌 NE ZAMAN KULLANIRIZ?</div>
        <p style="font-size:1rem;line-height:1.65;margin:0 0 14px;color:var(--ink);">${esc(topic.summary)}</p>

        ${
          topic.keywords?.length
            ? `
          <div style="padding-top:12px;border-top:1px solid var(--border);">
            <div class="slide-kicker" style="margin-bottom:8px;">🔑 ANAHTAR KELİMELER & ZAMAN İFADELERİ</div>
            <div class="flex-row" style="gap:7px;">
              ${topic.keywords.map((kw) => `<span class="keyword-pill">${esc(kw)}</span>`).join('')}
            </div>
          </div>
        `
            : ''
        }
      </section>

      <!-- Positive / Negative / Question Visual Structures -->
      <section class="panel">
        <div class="panel-header">
          <h3 class="panel-title">📐 Cümle Yapısı (Olumlu · Olumsuz · Soru)</h3>
        </div>
        <div class="grammar-structure-stack">
          ${topic.structures
            .map((s, i) => {
              const rKey = `${topic.id}-st-${i}`;
              const showTr = !gUi.hideTr || gUi.revealedTr.has(rKey);
              return `
                <div class="grammar-structure-card">
                  <div class="grammar-struct-head">
                    <span class="tag-chip accent">${esc(s.kind)}</span>
                  </div>
                  ${renderGrammarSyntaxBlocks(s.pattern)}
                  <div class="grammar-struct-ex">
                    <div class="grammar-struct-en">“${esc(s.example)}”</div>
                    <button type="button" class="grammar-inline-tr ${showTr ? '' : 'masked'}" data-gr-reveal="${esc(rKey)}">
                      ${showTr ? `🇹🇷 ${esc(s.tr)}` : '👁 Türkçe anlamını göster'}
                    </button>
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>
      </section>

      <!-- Conjugation / Comparison Reference Table -->
      ${
        topic.table
          ? `
        <section class="panel">
          <div class="panel-header">
            <h3 class="panel-title">📊 ${esc(topic.table.title)}</h3>
          </div>
          <div class="grammar-table-wrap">
            <table class="grammar-data-table">
              <thead>
                <tr>
                  ${topic.table.headers.map((h) => `<th>${esc(h)}</th>`).join('')}
                </tr>
              </thead>
              <tbody>
                ${topic.table.rows
                  .map(
                    (row) => `
                  <tr>
                    ${row.map((cell, ci) => `<td class="${ci === 0 ? 'col-lead' : ''}">${esc(cell)}</td>`).join('')}
                  </tr>
                `
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </section>
      `
          : ''
      }

      <!-- 4-5 Sub-Rules Grid -->
      <section class="panel">
        <div class="panel-header">
          <h3 class="panel-title">📘 Temel Kurallar & Püf Noktaları</h3>
        </div>
        <div class="rule-cards-grid">
          ${topic.rules
            .map(
              (r, i) => `
            <div class="rule-card-item">
              <div class="rule-card-head">
                <span class="cover-pattern-num">${i + 1}</span>
                <strong>${esc(r.title)}</strong>
              </div>
              <p class="small" style="margin:6px 0 8px;color:var(--ink-secondary);line-height:1.55;">${esc(r.desc)}</p>
              <div class="rule-sample-pill">${esc(r.sample)}</div>
            </div>
          `
            )
            .join('')}
        </div>
      </section>

      <!-- Common Mistakes Interactive Contrast -->
      <section class="panel">
        <div class="panel-header">
          <h3 class="panel-title">⚠️ Sık Yapılan Hatalar (Doğru & Yanlış)</h3>
          <button type="button" class="pill-btn ${gUi.hideMistakeFix ? 'btn-soft' : ''}" id="grToggleMistakeQuizBtn">
            ${gUi.hideMistakeFix ? '🎯 Önce Tahmin Et: Açık' : '👁 Tüm Doğrular Açık'}
          </button>
        </div>
        <div class="slide-mistake-stack">
          ${topic.mistakes
            .map((m, i) => {
              const mKey = `${topic.id}-m-${i}`;
              const open = !gUi.hideMistakeFix || gUi.revealedMistakes.has(mKey);
              return `
                <div class="slide-mistake-row">
                  <div class="slide-mistake-col bad">
                    <span class="slide-mistake-tag bad">❌ YANLIŞ</span>
                    <div class="slide-mistake-sent">${esc(m.wrong)}</div>
                  </div>
                  <div class="slide-mistake-arrow" aria-hidden="true">→</div>
                  ${
                    open
                      ? `
                    <div class="slide-mistake-col good">
                      <span class="slide-mistake-tag good">✅ DOĞRUSU</span>
                      <div class="slide-mistake-sent">${esc(m.right)}</div>
                      <div class="small muted" style="margin-top:5px;">${esc(m.why)}</div>
                    </div>
                  `
                      : `
                    <button type="button" class="slide-mistake-col reveal-btn" data-gr-mistake="${esc(mKey)}">
                      <span class="slide-mistake-tag">💡 NASIL DÜZELTİRİZ?</span>
                      <div style="font-weight:700;font-size:0.92rem;margin-top:4px;">Doğrusunu görmek için dokun →</div>
                    </button>
                  `
                  }
                </div>
              `;
            })
            .join('')}
        </div>
      </section>

      <!-- 5 Contextual Bilingual Examples -->
      <section class="panel">
        <div class="panel-header">
          <h3 class="panel-title">💬 Örnek Cümleler</h3>
          <button type="button" class="btn btn-primary btn-sm" data-grtab="exercises">✏️ Alıştırmalara Geç (${topic.exercises.length}) →</button>
        </div>
        <div class="grammar-examples-list">
          ${topic.examples
            .map((ex, i) => {
              const eKey = `${topic.id}-ex-${i}`;
              const showTr = !gUi.hideTr || gUi.revealedTr.has(eKey);
              return `
                <button type="button" class="grammar-example-row" data-gr-reveal="${esc(eKey)}">
                  <span class="cover-pattern-num">${i + 1}</span>
                  <div style="flex:1;min-width:0;text-align:left;">
                    <div class="grammar-struct-en">${esc(ex.en)}</div>
                    <div class="small ${showTr ? 'muted' : ''}" style="margin-top:2px;${showTr ? '' : 'color:var(--primary);font-weight:700;'}">
                      ${showTr ? `🇹🇷 ${esc(ex.tr)}` : '👁 Anlamı görmek için dokun'}
                    </div>
                  </div>
                </button>
              `;
            })
            .join('')}
        </div>
      </section>
    </div>
  `;
}

/* ==================== TAB 2: MULTIPLE-CHOICE EXERCISES (6 PER TOPIC) ==================== */
function renderExercisesTab(topic) {
  const list = topic.exercises;
  const idx = gUi.exIdx % list.length;
  const item = list[idx];
  const answered = gUi.exPicked !== null;
  const isRight = gUi.exPicked === item.answer;
  const pct = Math.round(((idx + 1) / list.length) * 100);

  return `
    <div class="study-stage">
      <div class="session-bar">
        <span class="small muted" style="font-weight:700;font-variant-numeric:tabular-nums;">Alıştırma ${idx + 1} / ${list.length}</span>
        <div class="session-progress-track"><div class="session-progress-fill" style="width:${pct}%"></div></div>
        <button type="button" class="btn btn-secondary btn-sm" id="grExNextSkip">Sonraki →</button>
      </div>

      <div class="translation-card">
        <div class="prompt-sentence-box">
          <div class="card-direction-label">BOŞLUĞA UYGUN SEÇENEĞİ BUL</div>
          <p class="prompt-sentence">${esc(item.prompt)}</p>
        </div>

        <div class="choice-grid">
          ${item.options
            .map((opt, i) => {
              let cls = '';
              if (answered) {
                if (opt === item.answer) cls = 'correct';
                else if (opt === gUi.exPicked) cls = 'wrong';
              }
              return `
                <button type="button" class="choice-btn ${cls}" data-grex-opt="${esc(opt)}" ${answered ? 'disabled' : ''}>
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
              <strong>${isRight ? '✅ Harika! Doğru cevap!' : `❌ Doğru cevap: “${esc(item.answer)}”`}</strong>
              ${
                idx < list.length - 1
                  ? `<button type="button" class="btn btn-primary btn-sm" id="grExNextDone">Sonraki Soru →</button>`
                  : `<button type="button" class="btn btn-primary btn-sm" data-grtab="transform">🛠️ Dönüştür & Düzelt →</button>`
              }
            </div>
            <div class="grammar-insight"><strong>🖍️ Kural:</strong> ${esc(item.rule)}</div>
          </div>
        `
            : ''
        }
      </div>
    </div>
  `;
}

/* ==================== TAB 3: ACTIVE TRANSFORM & ERROR CORRECTION (3 PER TOPIC) ==================== */
function renderTransformTab(topic) {
  const list = topic.transforms;
  const idx = gUi.trIdx % list.length;
  const item = list[idx];
  const pct = Math.round(((idx + 1) / list.length) * 100);

  return `
    <div class="study-stage">
      <div class="session-bar">
        <span class="small muted" style="font-weight:700;font-variant-numeric:tabular-nums;">Görev ${idx + 1} / ${list.length}</span>
        <div class="session-progress-track"><div class="session-progress-fill" style="width:${pct}%"></div></div>
        <button type="button" class="btn btn-secondary btn-sm" id="grTrSkipBtn">Sonraki →</button>
      </div>

      <div class="translation-card">
        <div class="card-meta-row">
          <span class="tag-chip accent">🛠️ ${esc(item.task)}</span>
          <span class="level-badge ${levelBadgeClass(topic.level)}">${esc(topic.level)}</span>
        </div>

        <div class="prompt-sentence-box">
          <div class="card-direction-label">VERİLEN CÜMLE</div>
          <p class="prompt-sentence">“${esc(item.source)}”</p>
        </div>

        <form id="grTransformForm" style="display:flex;flex-direction:column;gap:12px;">
          <input
            type="text"
            class="text-input"
            id="grTransformInput"
            value="${esc(gUi.trInput)}"
            placeholder="Dönüştürülmüş / düzeltilmiş İngilizce cümleyi yaz..."
            autocomplete="off"
            spellcheck="false"
            ${gUi.trEval ? 'disabled' : ''}
          />
          <div class="flex-between">
            <button type="button" class="btn btn-secondary btn-sm" id="grTrHintBtn">
              ${gUi.trHintShown ? '🙈 İpucunu Gizle' : '💡 İpucu Göster'}
            </button>
            ${
              !gUi.trEval
                ? `<button type="submit" class="btn btn-primary">Kontrol Et</button>`
                : idx < list.length - 1
                ? `<button type="button" class="btn btn-primary" id="grTrNextBtn">Sonraki Görev →</button>`
                : `<button type="button" class="btn btn-primary" id="grBackCatalogDoneBtn">📚 Tüm Konulara Dön</button>`
            }
          </div>
        </form>

        ${gUi.trHintShown && !gUi.trEval ? `<div class="hint-box mt-12"><strong>💡 İpucu:</strong> ${esc(item.hint)}</div>` : ''}

        ${
          gUi.trEval
            ? `
          <div class="diff-result-panel ${gUi.trEval.tier}">
            <div class="diff-header">
              <strong>${gUi.trEval.score >= 90 ? '🎉 Kusursuz dönüşüm!' : '💡 Doğru cümleye bakalım:'}</strong>
              <span class="diff-score-badge">%${gUi.trEval.score}</span>
            </div>
            <div style="font-family:var(--font-serif);font-size:1.22rem;font-weight:700;margin:8px 0;">${esc(item.answer)}</div>
            <div class="grammar-insight"><strong>🖍️ Açıklama:</strong> ${esc(item.rule)}</div>
          </div>
        `
            : ''
        }
      </div>
    </div>
  `;
}

/* ==================== EVENT BINDINGS ==================== */
function bindCatalogEvents(container, ctx, onAwardReward) {
  const { state } = ctx;
  container.querySelectorAll('[data-grlvl]').forEach((btn) => {
    btn.addEventListener('click', () => {
      gUi.levelFilter = btn.dataset.grlvl;
      playSfx('click', state.settings.sound);
      renderGrammarView(container, ctx, { onAwardReward });
    });
  });

  container.querySelectorAll('[data-open-grtopic]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openGrammarTopicById(btn.dataset.openGrtopic);
      playSfx('click', state.settings.sound);
      renderGrammarView(container, ctx, { onAwardReward });
    });
  });
}

function bindTopicEvents(container, ctx, topic, onAwardReward) {
  const { state, grantXp, notify } = ctx;
  const rerender = () => renderGrammarView(container, ctx, { onAwardReward });

  const award = (stars, xp) => {
    if (onAwardReward) onAwardReward(stars);
    else if (grantXp) grantXp(xp);
  };

  container.querySelector('#grBackCatalogBtn')?.addEventListener('click', () => {
    gUi.activeTopicId = null;
    playSfx('click', state.settings.sound);
    rerender();
  });
  container.querySelector('#grBackCatalogDoneBtn')?.addEventListener('click', () => {
    gUi.activeTopicId = null;
    playSfx('click', state.settings.sound);
    rerender();
  });

  const stepTopic = (delta) => {
    const idx = GRAMMAR_TOPICS.findIndex((t) => t.id === topic.id);
    const next = GRAMMAR_TOPICS[(idx + delta + GRAMMAR_TOPICS.length) % GRAMMAR_TOPICS.length];
    if (next) {
      openGrammarTopicById(next.id);
      playSfx('click', state.settings.sound);
      rerender();
    }
  };
  container.querySelector('#grPrevTopicBtn')?.addEventListener('click', () => stepTopic(-1));
  container.querySelector('#grNextTopicBtn')?.addEventListener('click', () => stepTopic(1));

  container.querySelectorAll('[data-grtab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      gUi.detailTab = btn.dataset.grtab;
      gUi.exPicked = null;
      gUi.trEval = null;
      playSfx('click', state.settings.sound);
      rerender();
    });
  });

  container.querySelector('#grToggleHideTrBtn')?.addEventListener('click', () => {
    gUi.hideTr = !gUi.hideTr;
    gUi.revealedTr.clear();
    playSfx('click', state.settings.sound);
    rerender();
  });

  container.querySelectorAll('[data-gr-reveal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!gUi.hideTr) return;
      const k = btn.dataset.grReveal;
      if (gUi.revealedTr.has(k)) gUi.revealedTr.delete(k);
      else gUi.revealedTr.add(k);
      playSfx('flip', state.settings.sound);
      rerender();
    });
  });

  container.querySelector('#grToggleMistakeQuizBtn')?.addEventListener('click', () => {
    gUi.hideMistakeFix = !gUi.hideMistakeFix;
    gUi.revealedMistakes.clear();
    playSfx('click', state.settings.sound);
    rerender();
  });

  container.querySelectorAll('[data-gr-mistake]').forEach((btn) => {
    btn.addEventListener('click', () => {
      gUi.revealedMistakes.add(btn.dataset.grMistake);
      playSfx('flip', state.settings.sound);
      rerender();
    });
  });

  // Exercises Tab
  const curEx = topic.exercises[gUi.exIdx % topic.exercises.length];
  container.querySelectorAll('[data-grex-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!curEx || gUi.exPicked !== null) return;
      gUi.exPicked = btn.dataset.grexOpt;
      if (gUi.exPicked === curEx.answer) {
        if (!gProgress.solvedEx.includes(curEx.id)) {
          gProgress.solvedEx.push(curEx.id);
          saveGrammarProgress(gProgress);
          award(1, 10);
        }
        playSfx('success', state.settings.sound);
        notify('✅ Doğru cevap!', 'xp');
      } else {
        playSfx('miss', state.settings.sound);
      }
      rerender();
    });
  });

  const nextEx = () => {
    gUi.exIdx = (gUi.exIdx + 1) % topic.exercises.length;
    gUi.exPicked = null;
    rerender();
  };
  container.querySelector('#grExNextSkip')?.addEventListener('click', nextEx);
  container.querySelector('#grExNextDone')?.addEventListener('click', nextEx);

  // Transform Tab
  const curTr = topic.transforms[gUi.trIdx % topic.transforms.length];
  container.querySelector('#grTransformInput')?.addEventListener('input', (e) => {
    gUi.trInput = e.target.value;
  });

  container.querySelector('#grTrHintBtn')?.addEventListener('click', () => {
    gUi.trHintShown = !gUi.trHintShown;
    rerender();
  });

  container.querySelector('#grTransformForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!curTr || gUi.trEval) return;
    const raw = (container.querySelector('#grTransformInput')?.value || gUi.trInput).trim();
    if (!raw) return;
    gUi.trInput = raw;
    const ev = evaluateTranslation(raw, curTr.answer, curTr.alternatives || []);
    gUi.trEval = ev;
    if (ev.score >= 90) {
      if (!gProgress.solvedTr.includes(curTr.id)) {
        gProgress.solvedTr.push(curTr.id);
        saveGrammarProgress(gProgress);
        award(2, 15);
      }
      playSfx('combo', state.settings.sound);
      notify('🎉 Kusursuz dönüşüm!', 'xp');
    } else {
      playSfx('miss', state.settings.sound);
    }
    rerender();
  });

  const nextTr = () => {
    gUi.trIdx = (gUi.trIdx + 1) % topic.transforms.length;
    gUi.trInput = '';
    gUi.trEval = null;
    gUi.trHintShown = false;
    rerender();
  };
  container.querySelector('#grTrNextBtn')?.addEventListener('click', nextTr);
  container.querySelector('#grTrSkipBtn')?.addEventListener('click', nextTr);
}

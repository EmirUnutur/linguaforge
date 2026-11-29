/**
 * Readlang-Style Interactive Reading Workshop (B1-C1)
 * Clickable target vocabulary words -> instant popup with IPA, TR meaning & 1-click Save to SRS Vocab
 * + IELTS / Cambridge style Comprehension Quiz per passage.
 */
import { READINGS_DATA } from '../data/readings.js';
import { playSfx } from '../engine/audio.js';
import { saveState } from '../engine/storage.js';
import { esc, levelBadge } from '../engine/ui.js';

const mState = {
  articleId: READINGS_DATA[0].id,
  selectedWordKey: null,
  quizAnswers: {}, // `${articleId}-${qIdx}` -> pickedIndex
  quizSubmitted: {}, // articleId -> true
};

function renderParagraphWithGlossary(paragraph) {
  return paragraph.replace(/\[\[([^\]]+)\]\]/g, (_, rawWord) => {
    const key = rawWord.toLowerCase();
    const isSel = mState.selectedWordKey === key ? 'selected' : '';
    return `<span class="gloss-word ${isSel}" data-gloss="${esc(key)}">${esc(rawWord)}</span>`;
  });
}

export function renderMediaLabView(container, ctx) {
  const { state, allVocab } = ctx;
  const lvl = state.settings.levelFilter;
  const visibleArticles = READINGS_DATA.filter((a) => lvl === 'ALL' || a.level === lvl);
  const article = visibleArticles.find((a) => a.id === mState.articleId) || visibleArticles[0] || READINGS_DATA[0];
  mState.articleId = article.id;

  const glossEntry = mState.selectedWordKey ? article.glossary[mState.selectedWordKey] : null;
  const alreadySaved = mState.selectedWordKey
    ? allVocab.some((w) => w.word.toLowerCase() === mState.selectedWordKey.toLowerCase())
    : false;
  const isSubmitted = !!mState.quizSubmitted[article.id];

  container.innerHTML = `
    <div class="mode-toolbar" style="padding:0 2px;">
      <div class="flex-row">
        <span class="tag-chip accent">📖 Readlang Etkileşimli Okuma</span>
        <span class="small muted">Vurgulu kelimelere dokun → anlamını gör ve kartlarına ekle</span>
      </div>
    </div>

    <div class="reader-layout">
      <div class="article-list">
        ${visibleArticles
          .map(
            (a) => `
          <button type="button" class="article-nav-card ${a.id === article.id ? 'active' : ''}" data-article="${esc(a.id)}">
            <div class="flex-between" style="margin-bottom:6px;">
              ${levelBadge(a.level)}
              <span class="small muted">${esc(a.readTime)}</span>
            </div>
            <div style="font-weight:700;font-size:0.9rem;line-height:1.35;">${esc(a.title)}</div>
            <div class="small muted" style="margin-top:4px;">${esc(a.subtitle)}</div>
          </button>
        `
          )
          .join('')}
      </div>

      <div>
        <article class="panel mb-16">
          <div class="flex-between mb-16">
            <div class="flex-row">
              ${levelBadge(article.level)}
              <span class="tag-chip">${esc(article.source)}</span>
            </div>
            <span class="small muted">${esc(article.readTime)} okuma</span>
          </div>

          <h2 style="font-family:var(--font-serif);font-size:1.75rem;margin:0 0 6px;line-height:1.25;">${esc(article.title)}</h2>
          <p class="muted small" style="margin:0 0 20px;">${esc(article.subtitle)} · <strong>Vurgulu kelimelere tıklayarak incele</strong></p>

          <div class="reader-prose">
            ${article.paragraphs.map((p) => `<p>${renderParagraphWithGlossary(p)}</p>`).join('')}
          </div>

          ${
            glossEntry
              ? `
            <div class="gloss-inspector">
              <div>
                <div class="flex-row" style="margin-bottom:4px;">
                  ${levelBadge(glossEntry.level)}
                  <strong style="font-family:var(--font-serif);font-size:1.3rem;">${esc(mState.selectedWordKey)}</strong>
                  <span class="ipa-text">${esc(glossEntry.ipa)}</span>
                  <span class="tag-chip">${esc(glossEntry.pos)}</span>
                </div>
                <div style="font-weight:700;color:var(--primary);">${esc(glossEntry.tr)}</div>
                <div class="small muted">${esc(glossEntry.def)}</div>
              </div>
              <div class="flex-row">
                ${
                  alreadySaved
                    ? `<span class="tag-chip">✓ Kelime Destende Mevcut</span>`
                    : `<button type="button" class="btn btn-primary btn-sm" id="saveGlossBtn">＋ Kelime Kartlarıma Ekle</button>`
                }
                <button type="button" class="icon-btn" id="closeGlossBtn" aria-label="Sözlüğü kapat">✕</button>
              </div>
            </div>
          `
              : `
            <div class="small muted" style="border-top:1px solid var(--border);padding-top:12px;">
              💡 İpucu: Metin içindeki renkli B1–C1 kelimelerden herhangi birine tıkla; anlamını gör ve tek tıkla kendi SRS kelime destene kaydet.
            </div>
          `
          }
        </article>

        <!-- Comprehension Quiz -->
        <section class="panel">
          <div class="panel-header">
            <h3 class="panel-title">Okuduğunu Anlama Testi (IELTS / Cambridge Tarzı)</h3>
            <span class="tag-chip accent">+35 XP</span>
          </div>

          ${article.questions
            .map((q, qi) => {
              const key = `${article.id}-${qi}`;
              const picked = mState.quizAnswers[key];
              return `
                <div style="margin-bottom:18px;padding-bottom:14px;border-bottom:1px solid var(--border);">
                  <div style="font-weight:700;margin-bottom:10px;">${qi + 1}. ${esc(q.q)}</div>
                  <div style="display:flex;flex-direction:column;gap:8px;">
                    ${q.options
                      .map((opt, oi) => {
                        let cls = '';
                        if (isSubmitted) {
                          if (oi === q.answerIndex) cls = 'correct';
                          else if (picked === oi) cls = 'wrong';
                        } else if (picked === oi) {
                          cls = 'selected';
                        }
                        return `
                          <button
                            type="button"
                            class="choice-btn ${cls}"
                            style="padding:11px 14px;font-size:0.86rem;${!isSubmitted && picked === oi ? 'border-color:var(--primary);background:var(--primary-soft);' : ''}"
                            data-rq="${qi}"
                            data-ro="${oi}"
                            ${isSubmitted ? 'disabled' : ''}
                          >
                            <span class="kbd">${String.fromCharCode(65 + oi)}</span>
                            <span>${esc(opt)}</span>
                          </button>
                        `;
                      })
                      .join('')}
                  </div>
                </div>
              `;
            })
            .join('')}

          <div class="flex-between">
            ${
              isSubmitted
                ? `<span style="font-weight:700;color:var(--success);">✓ Bu makalenin testini tamamladın!</span>`
                : `<button type="button" class="btn btn-primary" id="submitReadQuizBtn">Cevapları Değerlendir</button>`
            }
          </div>
        </section>
      </div>
    </div>
  `;

  bindReaderEvents(container, ctx);
}

function bindReaderEvents(container, ctx) {
  const { state, grantXp, notify } = ctx;

  container.querySelectorAll('[data-article]').forEach((btn) => {
    btn.addEventListener('click', () => {
      mState.articleId = btn.dataset.article;
      mState.selectedWordKey = null;
      renderMediaLabView(container, ctx);
    });
  });

  container.querySelectorAll('[data-gloss]').forEach((el) => {
    el.addEventListener('click', () => {
      mState.selectedWordKey = el.dataset.gloss;
      playSfx('click', state.settings.sound);
      renderMediaLabView(container, ctx);
    });
  });

  container.querySelector('#closeGlossBtn')?.addEventListener('click', () => {
    mState.selectedWordKey = null;
    renderMediaLabView(container, ctx);
  });

  container.querySelector('#saveGlossBtn')?.addEventListener('click', () => {
    const article = READINGS_DATA.find((a) => a.id === mState.articleId);
    const g = article?.glossary[mState.selectedWordKey];
    if (!g) return;
    const newWord = {
      id: `custom-voc-${Date.now()}`,
      word: mState.selectedWordKey,
      ipa: g.ipa,
      pos: g.pos,
      level: g.level,
      category: 'Okuma Sözlüğüm',
      tr: g.tr,
      enDef: g.def,
      exampleEn: `From "${article.title}"`,
      exampleTr: article.subtitle,
      collocations: [],
      synonyms: [],
      source: 'Readlang Okuma',
    };
    state.customVocab.unshift(newWord);
    saveState(state);
    playSfx('success', state.settings.sound);
    grantXp(8);
    notify(`✓ “${newWord.word}” Kelime Kartlarına eklendi!`, 'xp');
    renderMediaLabView(container, ctx);
  });

  container.querySelectorAll('[data-rq]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qi = Number(btn.dataset.rq);
      const oi = Number(btn.dataset.ro);
      mState.quizAnswers[`${mState.articleId}-${qi}`] = oi;
      renderMediaLabView(container, ctx);
    });
  });

  container.querySelector('#submitReadQuizBtn')?.addEventListener('click', () => {
    const article = READINGS_DATA.find((a) => a.id === mState.articleId);
    if (!article) return;
    let correctCount = 0;
    article.questions.forEach((q, qi) => {
      if (mState.quizAnswers[`${article.id}-${qi}`] === q.answerIndex) correctCount++;
    });
    mState.quizSubmitted[article.id] = true;
    const earned = 15 + correctCount * 10;
    playSfx(correctCount >= 2 ? 'combo' : 'success', state.settings.sound);
    grantXp(earned, { statKey: 'readingsCompleted' });
    notify(`📖 Okuma Testi: ${correctCount}/${article.questions.length} doğru (+${earned} XP)`, 'xp');
    renderMediaLabView(container, ctx);
  });
}

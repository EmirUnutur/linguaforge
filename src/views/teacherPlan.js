/**
 * 3–8. Sınıf Ders Stüdyosu — Bölüm 1: 📖 Konu & Kalıplar (Detaylı İnteraktif Konu Anlatım Slaytı)
 * Tamamen öğrenci odaklı, tablete özel çok slaytlı sunum destesi:
 *   - Slayt 1: 🎯 Ünite Kapağı, Konu Özeti & Kalıp Haritası
 *   - Slayt 2: 📘 Temel Kurallar (4 görsel kural kartı)
 *   - Slayt 3: 📊 Çekim & Karşılaştırma Tablosu
 *   - Slayt 4..6: 📐 Her Gramer Kalıbı için Ayrı Tam Ekran Slayt (Renkli Yapı Blokları + Kural Notu + Büyük Örnek + Dokun-Aç Türkçe + Ek Örnekler)
 *   - Slayt 7: 💬 Örnek Diyalog (4 satırlı gerçek hayat diyaloğu + dokun-aç Türkçe)
 *   - Slayt 8: ⚠️ Doğru mu, Yanlış mı? (3 etkileşimli ❌ → ✅ Düzeltme Kartı)
 *   - Slayt 9: 📚 Ünite Kelime Vitrini (16 hedef kelime — dokununca Kelime Sahnesine Geçiş)
 *   - Slayt 10: ⚡ Mini Kontrol (2 Hızlı Pekiştirme Sorusu + Yıldız Ödülü)
 * + Tek dokunuşla 📄 Tek Sayfa Özet görünümüne geçiş + Yatay dokunmatik kaydırma (swipe).
 * Not: Seslendirme (TTS) içermez.
 */
import { esc } from '../engine/ui.js';
import { playSfx } from '../engine/audio.js';
import { getPosTone, renderSyllableChips, highlightWordInSentence } from './teacherVocab.js';

const planUi = {
  viewMode: 'slides', // 'slides' | 'overview'
  unitId: null,
  slideIdx: 0,
  hideTr: false,
  revealedTrSlides: new Set(),
  hideMistakeFix: true,
  revealedMistakes: new Set(),
  miniAnswers: {},
};

export function resetPlanSlidesForUnit(unitId) {
  if (planUi.unitId !== unitId) {
    planUi.unitId = unitId;
    planUi.slideIdx = 0;
    planUi.revealedTrSlides.clear();
    planUi.revealedMistakes.clear();
  }
}

function renderSyntaxBlocks(pattern = '') {
  const tokens = pattern
    .split(/(\s*\+\s*|\s*→\s*|\s*·\s*|\s+\/\s+)/)
    .map((t) => t.trim())
    .filter(Boolean);

  let blockColorIdx = 0;
  return `
    <div class="syntax-block-row" aria-label="Cümle yapısı">
      ${tokens
        .map((tok) => {
          if (tok === '+' || tok === '→' || tok === '·' || tok === '/') {
            return `<span class="syntax-op ${tok === '/' ? 'syntax-or' : ''}" aria-hidden="true">${esc(tok === '/' ? 'veya' : tok)}</span>`;
          }
          const slotClass = `slot-${blockColorIdx % 4}`;
          blockColorIdx += 1;
          return `<span class="syntax-block ${slotClass}">${esc(tok)}</span>`;
        })
        .join('')}
    </div>
  `;
}

function getAllUnitMistakes(activeUnit) {
  const base = activeUnit.teachingGuide?.commonMistakes || [];
  const extra = activeUnit.lessonDetail?.extraMistake;
  return extra ? [...base, extra] : base;
}

function buildSlidesForUnit(activeUnit, unitCards, unitExercises) {
  const slides = [];
  const detail = activeUnit.lessonDetail || null;
  const formulas = activeUnit.grammarBoard?.formulas || [];
  const mistakes = getAllUnitMistakes(activeUnit);

  slides.push({ key: 'cover', shortLabel: '🎯 Kapak', type: 'cover' });

  if (detail?.rules?.length) {
    slides.push({ key: 'rules', shortLabel: '📘 Kurallar', type: 'rules', rules: detail.rules });
  }

  if (detail?.table?.rows?.length) {
    slides.push({ key: 'table', shortLabel: '📊 Tablo', type: 'table', table: detail.table });
  }

  formulas.forEach((f, i) => {
    slides.push({
      key: `formula-${i}`,
      shortLabel: `📐 Kalıp ${i + 1}`,
      type: 'formula',
      formulaIndex: i,
      formula: f,
      formulaNote: detail?.formulaNotes?.[i] || '',
      totalFormulas: formulas.length,
    });
  });

  if (detail?.dialogue?.lines?.length) {
    slides.push({ key: 'dialogue', shortLabel: '💬 Diyalog', type: 'dialogue', dialogue: detail.dialogue });
  }

  if (mistakes.length) {
    slides.push({ key: 'mistakes', shortLabel: '⚠️ Doğru/Yanlış', type: 'mistakes', mistakes });
  }

  if (unitCards.length) {
    slides.push({ key: 'vocab', shortLabel: `📚 Kelimeler (${unitCards.length})`, type: 'vocab' });
  }

  if (unitExercises.length) {
    slides.push({ key: 'check', shortLabel: '⚡ Kontrol', type: 'check', questions: unitExercises.slice(0, 2) });
  }

  return slides;
}

export function renderPlanTab({ band, student, activePlanUnitId, getAllCardsForBand }) {
  const activeUnit = band.units.find((u) => u.id === activePlanUnitId) || band.units[0];
  resetPlanSlidesForUnit(activeUnit.id);

  const allBandCards = getAllCardsForBand(band, student);
  const unitCards = allBandCards.filter((c) => c.unitId === activeUnit.id);
  const unitBuilders = band.builders.filter((b) => b.unitId === activeUnit.id);
  const unitExercises = band.exercises.filter((e) => e.unitId === activeUnit.id);

  const slides = buildSlidesForUnit(activeUnit, unitCards, unitExercises);
  if (planUi.slideIdx >= slides.length) planUi.slideIdx = 0;

  const unitRibbon = `
    <div class="unit-ribbon" role="tablist" aria-label="${esc(band.shortLabel)} üniteleri">
      ${band.units
        .map((u) => {
          const uCards = allBandCards.filter((c) => c.unitId === u.id);
          const uKnown = uCards.filter((c) => student.knownCardIds.includes(c.id)).length;
          const allDone = uCards.length > 0 && uKnown === uCards.length;
          return `
            <button
              type="button"
              class="unit-ribbon-chip ${u.id === activeUnit.id ? 'active' : ''}"
              data-plan-unit="${esc(u.id)}"
            >
              <span class="unit-ribbon-emoji" aria-hidden="true">${u.emoji}</span>
              <span class="unit-ribbon-num">${u.number}.</span>
              <span class="unit-ribbon-title">${esc(u.trTitle)}</span>
              ${allDone ? '<span class="unit-done-dot" title="Tamamlandı">✓</span>' : ''}
            </button>
          `;
        })
        .join('')}
    </div>
  `;

  const modeStrip = `
    <div class="lesson-substrip">
      <div class="flex-row" style="gap:8px;">
        <div class="vocab-view-toggle" role="group" aria-label="Konu görünümü">
          <button type="button" class="vocab-view-btn ${planUi.viewMode === 'slides' ? 'active' : ''}" data-plan-vmode="slides">🖥️ Konu Slaytı</button>
          <button type="button" class="vocab-view-btn ${planUi.viewMode === 'overview' ? 'active' : ''}" data-plan-vmode="overview">📄 Tek Sayfa Özet</button>
        </div>
        ${
          planUi.viewMode === 'slides'
            ? `<button type="button" class="pill-btn ${planUi.hideTr ? 'btn-soft' : ''}" id="togglePlanHideTrBtn">
                 ${planUi.hideTr ? '🙈 Türkçeler Gizli' : '🙈 Türkçeleri Gizle'}
               </button>`
            : ''
        }
      </div>

      <div class="flex-row" style="gap:6px;">
        <button type="button" class="pill-btn" data-launch-unit="${esc(activeUnit.id)}" data-target-tab="grammar">📐 Dilbilgisi</button>
        <button type="button" class="pill-btn" data-launch-unit="${esc(activeUnit.id)}" data-target-tab="vocab">📚 Kelimeler (${unitCards.length})</button>
        <button type="button" class="pill-btn" id="printUnitWorksheetBtn">🖨️ PDF</button>
      </div>
    </div>
  `;

  if (planUi.viewMode === 'overview') {
    return `${unitRibbon}${modeStrip}${renderSinglePageOverview(band, activeUnit, student, unitCards)}`;
  }

  const curSlide = slides[planUi.slideIdx];
  const slideHtml = renderSlideBody({
    slide: curSlide,
    band,
    activeUnit,
    student,
    unitCards,
    unitBuilders,
    unitExercises,
    slides,
  });

  return `
    ${modeStrip}
    <div class="lesson-deck-stage">
      <div class="slide-stepper" role="tablist" aria-label="Konu slaytları">
        ${slides
          .map(
            (s, i) => `
          <button
            type="button"
            class="slide-step-pill ${i === planUi.slideIdx ? 'active' : i < planUi.slideIdx ? 'visited' : ''}"
            data-plan-slide="${i}"
          >
            ${esc(s.shortLabel)}
          </button>
        `
          )
          .join('')}
      </div>

      <article class="lesson-slide-card slide-kind-${curSlide.type}" id="lessonSlideCard">
        <div class="slide-topbar">
          <div class="flex-row" style="gap:6px;">
            <span class="level-badge ${band.colorClass}">${esc(band.shortLabel)} · ${esc(band.cefr)}</span>
            <span class="tag-chip accent">Ünite ${activeUnit.number}: ${esc(activeUnit.trTitle)}</span>
          </div>
          <span class="slide-counter">${planUi.slideIdx + 1} / ${slides.length}</span>
        </div>

        <div class="slide-body">
          ${slideHtml}
        </div>

        <div class="slide-nav-dock">
          <button
            type="button"
            class="btn btn-secondary"
            id="planPrevSlideBtn"
            ${planUi.slideIdx === 0 ? 'disabled' : ''}
          >
            ← Önceki Slayt
          </button>

          <div class="slide-dots" aria-hidden="true">
            ${slides.map((_, i) => `<span class="slide-dot ${i === planUi.slideIdx ? 'active' : ''}"></span>`).join('')}
          </div>

          ${
            planUi.slideIdx < slides.length - 1
              ? `<button type="button" class="btn btn-primary" id="planNextSlideBtn">Sonraki Slayt →</button>`
              : `<button type="button" class="btn btn-primary" data-launch-unit="${esc(activeUnit.id)}" data-target-tab="vocab">📚 Kelime Sunumuna Geç →</button>`
          }
        </div>
      </article>
    </div>
  `;
}

function renderSlideBody({ slide, band, activeUnit, student, unitCards, unitBuilders, unitExercises, slides }) {
  const detail = activeUnit.lessonDetail || null;
  const formulas = activeUnit.grammarBoard?.formulas || [];
  const mistakes = getAllUnitMistakes(activeUnit);

  if (slide.type === 'cover') {
    const firstFormulaSlideIdx = slides.findIndex((s) => s.type === 'formula');
    return `
      <div class="slide-cover-layout">
        <div class="slide-cover-hero">
          <div class="slide-cover-medallion" aria-hidden="true">${activeUnit.emoji}</div>
          <div class="slide-cover-titles">
            <div class="slide-kicker">${esc(band.shortLabel)} · ÜNİTE ${activeUnit.number}</div>
            <h2 class="slide-cover-en">${esc(activeUnit.title)}</h2>
            <div class="slide-cover-tr">${esc(activeUnit.trTitle)}</div>
            ${detail?.conceptIntro ? `<p class="slide-cover-intro">${esc(detail.conceptIntro)}</p>` : ''}
          </div>
        </div>

        <div class="slide-cover-roadmap">
          <div class="slide-kicker" style="margin-bottom:6px;">BU ÜNİTENİN ANA KALIPLARI</div>
          <div class="cover-pattern-list">
            ${formulas
              .map(
                (f, i) => `
              <button type="button" class="cover-pattern-item" data-plan-slide="${firstFormulaSlideIdx >= 0 ? firstFormulaSlideIdx + i : i + 1}">
                <span class="cover-pattern-num">${i + 1}</span>
                <div class="cover-pattern-text">
                  <div class="cover-pattern-formula">${esc(f.pattern)}</div>
                  <div class="small muted">“${esc(f.example)}”</div>
                </div>
                <span class="cover-pattern-go">→</span>
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="slide-cover-stats">
          ${detail?.rules?.length ? `<span class="tag-chip accent">📘 ${detail.rules.length} Temel Kural</span>` : ''}
          <span class="tag-chip accent">📐 ${formulas.length} Ana Kalıp</span>
          <span class="tag-chip">📚 ${unitCards.length} Hedef Kelime</span>
          ${mistakes.length ? `<span class="tag-chip">⚠️ ${mistakes.length} Altın Kural</span>` : ''}
          ${unitExercises.length ? `<span class="tag-chip">⚡ Mini Kontrol</span>` : ''}
        </div>
      </div>
    `;
  }

  if (slide.type === 'rules') {
    return `
      <div class="slide-rules-layout">
        <div style="margin-bottom:10px;">
          <div class="slide-kicker">📘 KONUNUN TEMEL KURALLARI</div>
          <h3 style="font-family:var(--font-serif);font-size:1.38rem;margin:2px 0 0;">Adım Adım ${esc(activeUnit.trTitle)}</h3>
        </div>
        <div class="rule-cards-grid">
          ${slide.rules
            .map(
              (r, i) => `
            <div class="rule-card-item">
              <div class="rule-card-head">
                <span class="cover-pattern-num">${i + 1}</span>
                <strong>${esc(r.title)}</strong>
              </div>
              <p class="small" style="margin:5px 0 7px;color:var(--ink-secondary);line-height:1.5;">${esc(r.desc)}</p>
              <div class="rule-sample-pill">${esc(r.sample)}</div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  if (slide.type === 'table') {
    const tbl = slide.table;
    return `
      <div class="slide-table-layout">
        <div style="margin-bottom:12px;">
          <div class="slide-kicker">📊 GÖRSEL ÖZET TABLOSU</div>
          <h3 style="font-family:var(--font-serif);font-size:1.38rem;margin:2px 0 0;">${esc(tbl.title)}</h3>
        </div>
        <div class="grammar-table-wrap">
          <table class="grammar-data-table">
            <thead>
              <tr>${tbl.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${tbl.rows
                .map(
                  (row) => `
                <tr>${row.map((cell, ci) => `<td class="${ci === 0 ? 'col-lead' : ''}">${esc(cell)}</td>`).join('')}</tr>
              `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  if (slide.type === 'formula') {
    const f = slide.formula;
    const revealKey = `${activeUnit.id}-${slide.key}`;
    const showTr = !planUi.hideTr || planUi.revealedTrSlides.has(revealKey);

    const relatedBuilders = unitBuilders.slice(
      slide.formulaIndex % Math.max(1, unitBuilders.length),
      (slide.formulaIndex % Math.max(1, unitBuilders.length)) + 2
    );
    const extraExamples = relatedBuilders.length
      ? relatedBuilders.map((b) => ({ en: b.en, tr: b.tr, emoji: '💬' }))
      : unitCards.slice(slide.formulaIndex * 2, slide.formulaIndex * 2 + 2).map((c) => ({ en: c.example || c.en, tr: c.tr, emoji: c.emoji }));

    return `
      <div class="slide-formula-layout">
        <div class="flex-between">
          <div class="slide-kicker">KALIP ${slide.formulaIndex + 1} / ${slide.totalFormulas}</div>
          ${slide.formulaNote ? `<span class="formula-note-chip">💡 ${esc(slide.formulaNote)}</span>` : ''}
        </div>

        ${renderSyntaxBlocks(f.pattern)}

        <div class="slide-hero-example">
          <div class="slide-kicker" style="color:var(--primary);margin-bottom:2px;">ÖRNEK CÜMLE</div>
          <p class="slide-example-en">“${esc(f.example)}”</p>

          ${
            f.tr
              ? `
            <button type="button" class="slide-tr-bar ${showTr ? '' : 'masked'}" data-plan-reveal-tr="${esc(revealKey)}">
              ${
                showTr
                  ? `<span>🇹🇷 <strong>${esc(f.tr)}</strong></span>${planUi.hideTr ? '<span class="small muted">Gizle</span>' : ''}`
                  : `<span>👁 Türkçe Anlamını Göster</span><span class="tag-chip accent">Aç</span>`
              }
            </button>
          `
              : ''
          }
        </div>

        ${
          extraExamples.length
            ? `
          <div class="slide-extra-strip">
            <div class="slide-kicker" style="margin-bottom:6px;">BENZER ÖRNEKLER</div>
            <div class="slide-extra-grid">
              ${extraExamples
                .map((ex, ei) => {
                  const exKey = `${revealKey}-ex-${ei}`;
                  const exShown = !planUi.hideTr || planUi.revealedTrSlides.has(exKey);
                  return `
                    <button type="button" class="slide-extra-card" data-plan-reveal-tr="${esc(exKey)}">
                      <div class="slide-extra-en">${ex.emoji} ${esc(ex.en)}</div>
                      <div class="slide-extra-tr ${exShown ? '' : 'masked'}">
                        ${exShown ? `🇹🇷 ${esc(ex.tr)}` : '👁 Anlamı görmek için dokun'}
                      </div>
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>
        `
            : ''
        }
      </div>
    `;
  }

  if (slide.type === 'dialogue') {
    const dlg = slide.dialogue;
    return `
      <div class="slide-dialogue-layout">
        <div class="flex-between" style="margin-bottom:10px;">
          <div>
            <div class="slide-kicker">💬 GERÇEK HAYATTAN ÖRNEK DİYALOG</div>
            <h3 style="font-family:var(--font-serif);font-size:1.35rem;margin:2px 0 0;">${esc(dlg.title)}</h3>
          </div>
          <span class="small muted">${planUi.hideTr ? 'Çeviri için satıra dokun' : 'Karşılıklı oku'}</span>
        </div>

        <div class="dialogue-chat-list">
          ${dlg.lines
            .map((line, i) => {
              const dKey = `${activeUnit.id}-dlg-${i}`;
              const showTr = !planUi.hideTr || planUi.revealedTrSlides.has(dKey);
              const isAlt = i % 2 === 1;
              return `
                <button type="button" class="dialogue-bubble ${isAlt ? 'alt' : ''}" data-plan-reveal-tr="${esc(dKey)}">
                  <div class="dialogue-speaker">${esc(line.speaker)}</div>
                  <div class="dialogue-en">${esc(line.en)}</div>
                  <div class="dialogue-tr ${showTr ? '' : 'masked'}">
                    ${showTr ? `🇹🇷 ${esc(line.tr)}` : '👁 Türkçe çeviriyi göster'}
                  </div>
                </button>
              `;
            })
            .join('')}
        </div>
      </div>
    `;
  }

  if (slide.type === 'mistakes') {
    return `
      <div class="slide-mistakes-layout">
        <div class="flex-between" style="margin-bottom:10px;">
          <div>
            <div class="slide-kicker">⚠️ ALTIN KURALLAR (${slide.mistakes.length})</div>
            <h3 style="font-family:var(--font-serif);font-size:1.35rem;margin:2px 0 0;">Doğru mu, Yanlış mı?</h3>
          </div>
          <button type="button" class="pill-btn ${planUi.hideMistakeFix ? 'btn-soft' : ''}" id="toggleMistakeQuizBtn">
            ${planUi.hideMistakeFix ? '🎯 Önce Tahmin Et: Açık' : '👁 Tüm Doğrular Açık'}
          </button>
        </div>

        <div class="slide-mistake-stack">
          ${slide.mistakes
            .map((m, i) => {
              const mKey = `${activeUnit.id}-m-${i}`;
              const isOpen = !planUi.hideMistakeFix || planUi.revealedMistakes.has(mKey);
              return `
                <div class="slide-mistake-row">
                  <div class="slide-mistake-col bad">
                    <span class="slide-mistake-tag bad">❌ YANLIŞ</span>
                    <div class="slide-mistake-sent">${esc(m.wrong)}</div>
                  </div>
                  <div class="slide-mistake-arrow" aria-hidden="true">→</div>
                  ${
                    isOpen
                      ? `
                    <div class="slide-mistake-col good">
                      <span class="slide-mistake-tag good">✅ DOĞRUSU</span>
                      <div class="slide-mistake-sent">${esc(m.right)}</div>
                      <div class="small muted" style="margin-top:4px;">${esc(m.why)}</div>
                    </div>
                  `
                      : `
                    <button type="button" class="slide-mistake-col reveal-btn" data-reveal-mistake="${esc(mKey)}">
                      <span class="slide-mistake-tag">💡 NASIL DÜZELTİRİZ?</span>
                      <div style="font-weight:700;font-size:0.9rem;margin-top:3px;">Doğrusunu görmek için dokun →</div>
                    </button>
                  `
                  }
                </div>
              `;
            })
            .join('')}
        </div>
      </div>
    `;
  }

  if (slide.type === 'vocab') {
    return `
      <div class="slide-vocab-layout">
        <div class="flex-between" style="margin-bottom:10px;">
          <div>
            <div class="slide-kicker">📚 ÜNİTE SÖZLÜĞÜ</div>
            <h3 style="font-family:var(--font-serif);font-size:1.3rem;margin:2px 0 0;">Hedef Kelimeler (${unitCards.length})</h3>
          </div>
          <span class="small muted">Büyük slayt için bir kelimeye dokun</span>
        </div>

        <div class="plan-vocab-grid slide-vocab-scroll">
          ${unitCards
            .map((c) => {
              const isKnown = student.knownCardIds.includes(c.id);
              const isRetry = student.retryCardIds.includes(c.id);
              const tone = getPosTone(c.pos);
              return `
                <button
                  type="button"
                  class="plan-vocab-tile ${isKnown ? 'is-known' : isRetry ? 'is-retry' : ''}"
                  data-plan-spot-word="${esc(c.id)}"
                  data-plan-spot-unit="${esc(activeUnit.id)}"
                >
                  <div class="vocab-card-top">
                    <div class="vocab-medallion sm ${tone}" aria-hidden="true">${c.emoji}</div>
                    <div class="vocab-card-identity">
                      <div class="vocab-card-word-row">
                        <span class="vocab-en-big">${esc(c.en)}</span>
                        <span class="vocab-tr-pill">${esc(c.tr)}</span>
                      </div>
                      <div class="flex-row" style="gap:6px;margin-top:2px;">
                        ${renderSyllableChips(c.syllables)}
                        ${c.pos ? `<span class="tag-chip">${esc(c.pos)}</span>` : ''}
                      </div>
                    </div>
                  </div>
                  ${c.example ? `<p class="vocab-example-line" style="margin-top:4px;">“${highlightWordInSentence(c.example, c.en)}”</p>` : ''}
                </button>
              `;
            })
            .join('')}
        </div>
      </div>
    `;
  }

  return `
    <div class="slide-check-layout">
      <div style="margin-bottom:12px;">
        <div class="slide-kicker">⚡ HIZLI PEKİŞTİRME</div>
        <h3 style="font-family:var(--font-serif);font-size:1.35rem;margin:2px 0 0;">Konuyu Kavradık mı? (+1 ⭐)</h3>
      </div>

      <div class="slide-check-list">
        ${slide.questions
          .map((q, qi) => {
            const key = `${activeUnit.id}-${q.id}`;
            const picked = planUi.miniAnswers[key] ?? null;
            const answered = picked !== null;
            const isRight = picked === q.answer;
            return `
              <div class="slide-check-item">
                <div class="slide-check-prompt">${qi + 1}. ${esc(q.prompt)}</div>
                <div class="slide-check-opts">
                  ${q.options
                    .map((opt) => {
                      let cls = '';
                      if (answered) {
                        if (opt === q.answer) cls = 'correct';
                        else if (opt === picked) cls = 'wrong';
                      }
                      return `
                        <button
                          type="button"
                          class="choice-btn compact ${cls}"
                          data-mini-q="${esc(key)}"
                          data-mini-ex="${esc(q.id)}"
                          data-mini-ans="${esc(q.answer)}"
                          data-mini-opt="${esc(opt)}"
                          ${answered ? 'disabled' : ''}
                        >
                          <span>${esc(opt)}</span>
                        </button>
                      `;
                    })
                    .join('')}
                </div>
                ${
                  answered
                    ? `<div class="small" style="margin-top:6px;font-weight:600;color:${isRight ? 'var(--success)' : 'var(--danger)'};">
                         ${isRight ? '✅ Harika! (+1 ⭐)' : `❌ Doğru cevap: ${esc(q.answer)}`} — <span class="muted" style="font-weight:500;">${esc(q.rule)}</span>
                       </div>`
                    : ''
                }
              </div>
            `;
          })
          .join('')}
      </div>

      <div class="slide-next-launch">
        <span class="small muted" style="font-weight:700;">Şimdi Pratiğe Geç:</span>
        <div class="flex-row" style="gap:8px;">
          <button type="button" class="btn btn-primary btn-sm" data-launch-unit="${esc(activeUnit.id)}" data-target-tab="vocab">📚 Kelimeler (${unitCards.length})</button>
          <button type="button" class="btn btn-soft btn-sm" data-launch-unit="${esc(activeUnit.id)}" data-target-tab="grammar">📐 Dilbilgisi</button>
          <button type="button" class="btn btn-secondary btn-sm" data-launch-unit="${esc(activeUnit.id)}" data-target-tab="practice">🎲 Oyunlar</button>
        </div>
      </div>
    </div>
  `;
}

function renderSinglePageOverview(band, activeUnit, student, unitCards) {
  const detail = activeUnit.lessonDetail || null;
  const mistakes = getAllUnitMistakes(activeUnit);

  return `
    <div style="display:flex;flex-direction:column;gap:16px;">
      <section class="panel">
        <div class="panel-header">
          <div>
            <div class="flex-row" style="margin-bottom:6px;">
              <span class="level-badge ${band.colorClass}">${esc(band.shortLabel)} · ${esc(band.cefr)}</span>
              <span class="tag-chip accent">Ünite ${activeUnit.number}</span>
            </div>
            <h2 style="font-family:var(--font-serif);font-size:1.58rem;margin:0;line-height:1.22;">
              ${activeUnit.emoji} ${esc(activeUnit.title)} — ${esc(activeUnit.trTitle)}
            </h2>
          </div>
          <div class="flex-row">
            <button type="button" class="btn btn-primary btn-sm" data-launch-unit="${esc(activeUnit.id)}" data-target-tab="vocab">📚 Kelime Sunumu</button>
            <button type="button" class="btn btn-soft btn-sm" data-launch-unit="${esc(activeUnit.id)}" data-target-tab="grammar">📐 Dilbilgisi</button>
          </div>
        </div>

        ${detail?.conceptIntro ? `<p style="margin:0 0 16px;font-size:0.96rem;line-height:1.65;color:var(--ink);">${esc(detail.conceptIntro)}</p>` : ''}

        <div class="grammar-board">
          <div class="grammar-board-title">🖍️ ${esc(activeUnit.grammarBoard.title.replace(/^Tahta Özeti:\s*/i, ''))}</div>
          <div class="grammar-formula-list">
            ${activeUnit.grammarBoard.formulas
              .map(
                (f, i) => `
              <div class="grammar-formula-row">
                <div class="formula-pill">${esc(f.pattern)}</div>
                <div class="formula-ex-wrap">
                  <div class="formula-ex">${esc(f.example)}</div>
                  ${f.tr ? `<div class="formula-tr">🇹🇷 ${esc(f.tr)}</div>` : ''}
                  ${detail?.formulaNotes?.[i] ? `<div class="small" style="opacity:0.88;margin-top:2px;">💡 ${esc(detail.formulaNotes[i])}</div>` : ''}
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>

        ${
          detail?.rules?.length
            ? `
          <div class="guide-section mt-18">
            <div class="guide-label">📘 Temel Kurallar</div>
            <div class="rule-cards-grid">
              ${detail.rules
                .map(
                  (r, i) => `
                <div class="rule-card-item">
                  <div class="rule-card-head"><span class="cover-pattern-num">${i + 1}</span><strong>${esc(r.title)}</strong></div>
                  <p class="small" style="margin:5px 0 7px;color:var(--ink-secondary);line-height:1.5;">${esc(r.desc)}</p>
                  <div class="rule-sample-pill">${esc(r.sample)}</div>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        `
            : ''
        }

        ${
          detail?.table?.rows?.length
            ? `
          <div class="guide-section mt-18">
            <div class="guide-label">📊 ${esc(detail.table.title)}</div>
            <div class="grammar-table-wrap">
              <table class="grammar-data-table">
                <thead><tr>${detail.table.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
                <tbody>
                  ${detail.table.rows.map((row) => `<tr>${row.map((cell, ci) => `<td class="${ci === 0 ? 'col-lead' : ''}">${esc(cell)}</td>`).join('')}</tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `
            : ''
        }

        ${
          detail?.dialogue?.lines?.length
            ? `
          <div class="guide-section mt-18">
            <div class="guide-label">💬 Örnek Diyalog: ${esc(detail.dialogue.title)}</div>
            <div class="dialogue-chat-list">
              ${detail.dialogue.lines
                .map(
                  (line, i) => `
                <div class="dialogue-bubble ${i % 2 === 1 ? 'alt' : ''}">
                  <div class="dialogue-speaker">${esc(line.speaker)}</div>
                  <div class="dialogue-en">${esc(line.en)}</div>
                  <div class="dialogue-tr">🇹🇷 ${esc(line.tr)}</div>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        `
            : ''
        }

        ${
          mistakes.length
            ? `
          <div class="guide-section mt-18">
            <div class="guide-label">⚠️ Dikkat! Doğru & Yanlış</div>
            <div class="mistake-compare-list">
              ${mistakes
                .map(
                  (m) => `
                <div class="mistake-compare-card">
                  <div class="mistake-pair">
                    <span class="mistake-bad">❌ ${esc(m.wrong)}</span>
                    <span class="mistake-arrow">→</span>
                    <span class="mistake-good">✅ ${esc(m.right)}</span>
                  </div>
                  <div class="small muted" style="margin-top:4px;">${esc(m.why)}</div>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        `
            : ''
        }
      </section>

      <section class="panel">
        <div class="panel-header">
          <div>
            <h3 class="panel-title">📚 Ünite Kelimeleri (${unitCards.length})</h3>
            <span class="small muted">Büyük sunum kartını açmak için bir kelimeye dokun</span>
          </div>
          <button type="button" class="btn btn-primary btn-sm" data-launch-unit="${esc(activeUnit.id)}" data-target-tab="vocab">🖥️ Sahne Sunumu →</button>
        </div>
        <div class="plan-vocab-grid">
          ${unitCards
            .map((c) => {
              const isKnown = student.knownCardIds.includes(c.id);
              const isRetry = student.retryCardIds.includes(c.id);
              const tone = getPosTone(c.pos);
              return `
                <button
                  type="button"
                  class="plan-vocab-tile ${isKnown ? 'is-known' : isRetry ? 'is-retry' : ''}"
                  data-plan-spot-word="${esc(c.id)}"
                  data-plan-spot-unit="${esc(activeUnit.id)}"
                >
                  <div class="vocab-card-top">
                    <div class="vocab-medallion sm ${tone}" aria-hidden="true">${c.emoji}</div>
                    <div class="vocab-card-identity">
                      <div class="vocab-card-word-row">
                        <span class="vocab-en-big">${esc(c.en)}</span>
                        <span class="vocab-tr-pill">${esc(c.tr)}</span>
                      </div>
                      <div class="flex-row" style="gap:6px;margin-top:2px;">
                        ${renderSyllableChips(c.syllables)}
                        ${c.pos ? `<span class="tag-chip">${esc(c.pos)}</span>` : ''}
                      </div>
                    </div>
                  </div>
                  <div class="vocab-card-body">
                    ${c.example ? `<p class="vocab-example-line">“${highlightWordInSentence(c.example, c.en)}”</p>` : ''}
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

export function bindPlanTabEvents({
  container,
  band,
  student,
  store,
  soundEnabled,
  saveTeacherStore,
  getAllCardsForBand,
  activePlanUnitId,
  onSelectUnit,
  onLaunchUnit,
  onOpenWordInSpotlight,
  onPrintWorksheet,
  notify,
  rerender,
}) {
  const activeUnit = band.units.find((u) => u.id === activePlanUnitId) || band.units[0];
  const allBandCards = getAllCardsForBand(band, student);
  const unitCards = allBandCards.filter((c) => c.unitId === activeUnit.id);
  const unitExercises = band.exercises.filter((e) => e.unitId === activeUnit.id);
  const totalSlides = buildSlidesForUnit(activeUnit, unitCards, unitExercises).length;

  container.querySelectorAll('[data-plan-unit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      planUi.slideIdx = 0;
      onSelectUnit(btn.dataset.planUnit);
    });
  });

  container.querySelectorAll('[data-plan-vmode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      planUi.viewMode = btn.dataset.planVmode;
      playSfx('click', soundEnabled);
      rerender(false);
    });
  });

  container.querySelector('#togglePlanHideTrBtn')?.addEventListener('click', () => {
    planUi.hideTr = !planUi.hideTr;
    planUi.revealedTrSlides.clear();
    playSfx('click', soundEnabled);
    rerender(false);
  });

  container.querySelectorAll('[data-plan-slide]').forEach((btn) => {
    btn.addEventListener('click', () => {
      planUi.slideIdx = Math.max(0, Math.min(totalSlides - 1, Number(btn.dataset.planSlide) || 0));
      playSfx('click', soundEnabled);
      rerender(false);
    });
  });

  const stepSlide = (delta) => {
    const next = planUi.slideIdx + delta;
    if (next < 0 || next >= totalSlides) return;
    planUi.slideIdx = next;
    playSfx('click', soundEnabled);
    rerender(false);
  };

  container.querySelector('#planPrevSlideBtn')?.addEventListener('click', () => stepSlide(-1));
  container.querySelector('#planNextSlideBtn')?.addEventListener('click', () => stepSlide(1));

  const slideCard = container.querySelector('#lessonSlideCard');
  if (slideCard) {
    let startX = null;
    let startY = null;
    slideCard.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches.length !== 1) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      },
      { passive: true }
    );
    slideCard.addEventListener(
      'touchend',
      (e) => {
        if (startX === null || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        startX = null;
        startY = null;
        if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          stepSlide(dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );
  }

  container.querySelectorAll('[data-plan-reveal-tr]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!planUi.hideTr) return;
      const key = btn.dataset.planRevealTr;
      if (planUi.revealedTrSlides.has(key)) planUi.revealedTrSlides.delete(key);
      else planUi.revealedTrSlides.add(key);
      playSfx('flip', soundEnabled);
      rerender(false);
    });
  });

  container.querySelector('#toggleMistakeQuizBtn')?.addEventListener('click', () => {
    planUi.hideMistakeFix = !planUi.hideMistakeFix;
    planUi.revealedMistakes.clear();
    playSfx('click', soundEnabled);
    rerender(false);
  });

  container.querySelectorAll('[data-reveal-mistake]').forEach((btn) => {
    btn.addEventListener('click', () => {
      planUi.revealedMistakes.add(btn.dataset.revealMistake);
      playSfx('flip', soundEnabled);
      rerender(false);
    });
  });

  container.querySelectorAll('[data-mini-q]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.miniQ;
      if (planUi.miniAnswers[key] !== undefined) return;
      const picked = btn.dataset.miniOpt;
      const ans = btn.dataset.miniAns;
      const exId = btn.dataset.miniEx;
      planUi.miniAnswers[key] = picked;
      if (picked === ans) {
        if (exId && !student.solvedExerciseIds.includes(exId)) student.solvedExerciseIds.push(exId);
        student.stars += 1;
        saveTeacherStore(store);
        playSfx('success', soundEnabled);
        notify('⭐ Doğru! +1 Yıldız', 'xp');
      } else {
        playSfx('miss', soundEnabled);
      }
      rerender(false);
    });
  });

  container.querySelectorAll('[data-launch-unit]').forEach((btn) => {
    btn.addEventListener('click', () => onLaunchUnit(btn.dataset.launchUnit, btn.dataset.targetTab || 'vocab'));
  });

  container.querySelectorAll('[data-plan-spot-word]').forEach((btn) => {
    btn.addEventListener('click', () => onOpenWordInSpotlight(btn.dataset.planSpotUnit, btn.dataset.planSpotWord));
  });

  container.querySelector('#printUnitWorksheetBtn')?.addEventListener('click', () => onPrintWorksheet());
}

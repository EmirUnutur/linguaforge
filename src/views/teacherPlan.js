/**
 * Ders Stüdyosu — Tab 1: Konu & Kalıplar (Tamamen Öğrenci Odaklı)
 * İçerik:
 *   - Sınıf ünite listesi (her ünitede öğrenilen kelime ilerlemesi)
 *   - Görsel Kalıp & Örnekler Tahtası (Formüller + İngilizce & Türkçe örnekler)
 *   - Dikkat! Doğru / Yanlış Karşılaştırma Kartları (❌ → ✅)
 *   - Ünite Kelimeleri (Büyük Sahne Sunumuna tek dokunuşla geçiş)
 */
import { esc } from '../engine/ui.js';
import { getPosTone, renderSyllableChips, highlightWordInSentence } from './teacherVocab.js';

export function renderPlanTab({ band, student, activePlanUnitId, getAllCardsForBand }) {
  const activeUnit = band.units.find((u) => u.id === activePlanUnitId) || band.units[0];
  const allBandCards = getAllCardsForBand(band, student);
  const unitCards = allBandCards.filter((c) => c.unitId === activeUnit.id);
  const mistakes = activeUnit.teachingGuide?.commonMistakes || [];

  return `
    <div class="reader-layout teacher-plan-layout">
      <!-- Unit List Sidebar -->
      <div class="article-list teacher-unit-list">
        <div class="small muted" style="font-weight:800;padding:2px 4px 6px;letter-spacing:0.03em;">
          📚 ${esc(band.shortLabel)} Üniteleri (${band.units.length})
        </div>
        ${band.units
          .map((u) => {
            const uCards = allBandCards.filter((c) => c.unitId === u.id);
            const uKnown = uCards.filter((c) => student.knownCardIds.includes(c.id)).length;
            const uPct = uCards.length ? Math.round((uKnown / uCards.length) * 100) : 0;
            return `
              <button type="button" class="article-nav-card ${u.id === activeUnit.id ? 'active' : ''}" data-plan-unit="${esc(u.id)}">
                <div class="flex-between" style="margin-bottom:5px;">
                  <span class="tag-chip accent">Ünite ${u.number}</span>
                  <span style="font-size:1.2rem;">${u.emoji}</span>
                </div>
                <div style="font-weight:800;font-size:0.92rem;line-height:1.3;">${esc(u.title)}</div>
                <div class="small muted" style="margin-top:2px;">${esc(u.trTitle)}</div>
                <div class="unit-mini-progress">
                  <div class="unit-mini-bar"><div style="width:${uPct}%"></div></div>
                  <span>${uKnown}/${uCards.length} kelime</span>
                </div>
              </button>
            `;
          })
          .join('')}
      </div>

      <!-- Active Unit Student Stage -->
      <div style="display:flex;flex-direction:column;gap:16px;min-width:0;">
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
              <button type="button" class="btn btn-soft btn-sm" data-launch-unit="${esc(activeUnit.id)}" data-target-tab="quiz">🎲 Kutu Oyunu</button>
              <button type="button" class="btn btn-secondary btn-sm" id="printUnitWorksheetBtn">🖨️ Çalışma Kağıdı</button>
            </div>
          </div>

          <!-- Visual Grammar Patterns Board -->
          <div class="grammar-board">
            <div class="grammar-board-title">🖍️ ${esc(activeUnit.grammarBoard.title.replace(/^Tahta Özeti:\s*/i, ''))}</div>
            <div class="grammar-formula-list">
              ${activeUnit.grammarBoard.formulas
                .map(
                  (f) => `
                <div class="grammar-formula-row">
                  <div class="formula-pill">${esc(f.pattern)}</div>
                  <div class="formula-ex-wrap">
                    <div class="formula-ex">${esc(f.example)}</div>
                    ${f.tr ? `<div class="formula-tr">🇹🇷 ${esc(f.tr)}</div>` : ''}
                  </div>
                </div>
              `
                )
                .join('')}
            </div>
          </div>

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

        <!-- Unit Target Vocabulary (Editorial Medallion Tiles — Tap any word for Spotlight Slide!) -->
        <section class="panel">
          <div class="panel-header">
            <div>
              <h3 class="panel-title">📚 Ünite Kelimeleri (${unitCards.length})</h3>
              <span class="small muted">Büyük sunum kartını açmak için bir kelimeye dokun</span>
            </div>
            <div class="flex-row">
              <button type="button" class="btn btn-primary btn-sm" data-launch-unit="${esc(activeUnit.id)}" data-target-tab="vocab">🖥️ Sahne Sunumu →</button>
              <button type="button" class="btn btn-secondary btn-sm" data-launch-unit="${esc(activeUnit.id)}" data-target-tab="builder">🧩 Cümle Tahtası →</button>
            </div>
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
                      <div class="flex-between" style="margin-top:4px;">
                        <span class="small muted">${c.chunk ? `🧩 ${esc(c.chunk)}` : ''}</span>
                        <span class="small" style="font-weight:700;color:${isKnown ? 'var(--success)' : isRetry ? 'var(--warning)' : 'var(--primary)'};">
                          ${isKnown ? '✓ Öğrenildi' : isRetry ? '🔁 Tekrar' : '🖥️ Sahnede Aç →'}
                        </span>
                      </div>
                    </div>
                  </button>
                `;
              })
              .join('')}
          </div>
        </section>
      </div>
    </div>
  `;
}

export function bindPlanTabEvents({ container, onSelectUnit, onLaunchUnit, onOpenWordInSpotlight, onPrintWorksheet }) {
  container.querySelectorAll('[data-plan-unit]').forEach((btn) => {
    btn.addEventListener('click', () => onSelectUnit(btn.dataset.planUnit));
  });

  container.querySelectorAll('[data-launch-unit]').forEach((btn) => {
    btn.addEventListener('click', () => onLaunchUnit(btn.dataset.launchUnit, btn.dataset.targetTab || 'vocab'));
  });

  container.querySelectorAll('[data-plan-spot-word]').forEach((btn) => {
    btn.addEventListener('click', () => onOpenWordInSpotlight(btn.dataset.planSpotUnit, btn.dataset.planSpotWord));
  });

  container.querySelector('#printUnitWorksheetBtn')?.addEventListener('click', () => onPrintWorksheet());
}

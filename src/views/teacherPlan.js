/**
 * Öğretmen Alanı — Tab 1: Ayrıntılı MEB Ders Planı & Konu Anlatımı
 * İçerik:
 *   - MEB sınıf müfredatı ünite listesi (her ünitede öğrencinin kelime ilerlemesi)
 *   - Ayrıntılı Konu Anlatımı (özet, adım adım anlatım, sık yapılan hatalar ❌→✅, etkileşimli CCQ, farklılaştırma)
 *   - Tek tıkla Ödev Kutusuna Aktarma
 *   - Görsel Tahta Özeti (Grammar Board + Türkçe anlamları)
 *   - 5 Aşamalı Dakika-Dakika Etkileşimli 45 dk Ders Akışı (her aşamadan araca doğrudan geçiş)
 *   - Ünite Hedef Kelimeleri önizlemesi + Kelime Öğrenme Stüdyosu geçişi
 */
import { esc } from '../engine/ui.js';
import { getPosTone, renderSyllableChips, highlightWordInSentence } from './teacherVocab.js';

const TAB_LABELS = {
  vocab: '📚 Kelimeye Geç',
  cards: '🃏 Kartlar',
  board: '🖍️ Tahtaya Geç',
  builder: '🧩 Cümle Tahtası',
  quiz: '🎲 Kutu Oyunu',
  speaking: '💬 Konuşma',
  report: '📝 Rapor & PDF',
};

export function renderPlanTab({ band, student, store, activePlanUnitId, revealedCcqs, getAllCardsForBand }) {
  const activeUnit = band.units.find((u) => u.id === activePlanUnitId) || band.units[0];
  const allBandCards = getAllCardsForBand(band, student);
  const unitCards = allBandCards.filter((c) => c.unitId === activeUnit.id);
  const guide = activeUnit.teachingGuide || null;

  return `
    <div class="reader-layout teacher-plan-layout">
      <!-- Unit List Sidebar -->
      <div class="article-list teacher-unit-list">
        <div class="small muted" style="font-weight:800;padding:2px 4px 6px;letter-spacing:0.03em;">
          📚 ${esc(band.mebProgram || band.title)} (${band.units.length} Ünite)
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

      <!-- Active Unit Detailed Lesson Plan -->
      <div style="display:flex;flex-direction:column;gap:16px;min-width:0;">
        <section class="panel">
          <div class="panel-header">
            <div>
              <div class="flex-row" style="margin-bottom:6px;">
                <span class="level-badge ${band.colorClass}">${esc(band.shortLabel)} · ${esc(band.cefr)}</span>
                <span class="tag-chip accent">${esc(activeUnit.mebTag || `Ünite ${activeUnit.number}`)}</span>
              </div>
              <h2 style="font-family:var(--font-serif);font-size:1.52rem;margin:0;line-height:1.25;">
                ${activeUnit.emoji} ${esc(activeUnit.title)} — ${esc(activeUnit.trTitle)}
              </h2>
            </div>
            <div class="flex-row">
              <button type="button" class="btn btn-primary btn-sm" data-launch-unit="${esc(activeUnit.id)}" data-target-tab="vocab">📚 Kelime Öğren</button>
              <button type="button" class="btn btn-soft btn-sm" data-launch-unit="${esc(activeUnit.id)}" data-target-tab="quiz">🎲 Kutu Oyunu</button>
              <button type="button" class="btn btn-secondary btn-sm" id="printUnitWorksheetBtn">🖨️ Çalışma Kağıdı</button>
            </div>
          </div>

          ${
            !store.studentMode
              ? `
            <div class="hint-box" style="margin-top:0;margin-bottom:16px;">
              <strong>👩‍🏫 Isınma Aktivitesi (İlk 5 dk):</strong> ${esc(activeUnit.warmup)}
            </div>
          `
              : ''
          }

          <!-- Visual Grammar Board (Always visible, including Student Mode!) -->
          <div class="grammar-board">
            <div class="grammar-board-title">🖍️ ${esc(activeUnit.grammarBoard.title)}</div>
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
            ${
              !store.studentMode && activeUnit.grammarBoard.tip
                ? `<div class="small" style="margin-top:10px;opacity:0.95;"><strong>💡 Öğretmen Püf Noktası:</strong> ${esc(activeUnit.grammarBoard.tip)}</div>`
                : ''
            }
          </div>

          <!-- Detailed Teaching Guide (Teacher View) -->
          ${
            !store.studentMode && guide
              ? `
            <div class="teaching-guide-box mt-18">
              <div class="flex-between" style="margin-bottom:10px;">
                <h3 style="margin:0;font-size:1.05rem;font-weight:800;">📖 Ayrıntılı Konu Anlatımı (Öğretmen Rehberi)</h3>
                <span class="tag-chip accent">1-on-1 Anlatım Notu</span>
              </div>
              <p style="margin:0 0 12px;font-size:0.9rem;line-height:1.6;color:var(--ink);">${esc(guide.summary)}</p>

              <div class="guide-section">
                <div class="guide-label">🔑 Adım Adım Konu Anlatım Noktaları</div>
                <ol class="guide-steps-list">
                  ${guide.keyPoints.map((kp) => `<li>${esc(kp)}</li>`).join('')}
                </ol>
              </div>

              ${
                guide.commonMistakes?.length
                  ? `
                <div class="guide-section mt-12">
                  <div class="guide-label">⚠️ Sık Yapılan Hatalar & Türk Öğrenci Tuzakları</div>
                  <div class="mistake-compare-list">
                    ${guide.commonMistakes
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

              ${
                guide.ccq?.length
                  ? `
                <div class="guide-section mt-12">
                  <div class="guide-label">🎯 Anında Anlama Kontrol Soruları (CCQ — Anlatım Sonrası Sor)</div>
                  <div class="ccq-list">
                    ${guide.ccq
                      .map((item, idx) => {
                        const key = `${activeUnit.id}-${idx}`;
                        const shown = revealedCcqs.has(key);
                        return `
                          <div class="ccq-item">
                            <div class="flex-between" style="gap:10px;">
                              <div class="small" style="font-weight:700;">❓ ${esc(item.q)}</div>
                              <button type="button" class="pill-btn" style="font-size:0.75rem;padding:4px 10px;min-height:30px;" data-toggle-ccq="${esc(key)}">
                                ${shown ? 'Gizle' : 'Cevabı Göster'}
                              </button>
                            </div>
                            ${shown ? `<div class="ccq-answer">✅ ${esc(item.a)}</div>` : ''}
                          </div>
                        `;
                      })
                      .join('')}
                  </div>
                </div>
              `
                  : ''
              }

              ${
                guide.differentiation
                  ? `
                <div class="grid-2 mt-12" style="gap:10px;">
                  <div class="diff-tip-card support">
                    <div class="small" style="font-weight:800;margin-bottom:4px;">🛟 Zorlanan Öğrenci İçin Destek</div>
                    <div class="small">${esc(guide.differentiation.support)}</div>
                  </div>
                  <div class="diff-tip-card challenge">
                    <div class="small" style="font-weight:800;margin-bottom:4px;">🚀 Hızlı Öğrenci İçin Meydan Okuma</div>
                    <div class="small">${esc(guide.differentiation.challenge)}</div>
                  </div>
                </div>
              `
                  : ''
              }

              ${
                guide.homework
                  ? `
                <div class="unit-hw-banner mt-12">
                  <div>
                    <div class="small" style="font-weight:800;">🏠 Önerilen Ünite Ev Ödevi</div>
                    <div class="small" style="margin-top:2px;">${esc(guide.homework)}</div>
                  </div>
                  <button type="button" class="btn btn-soft btn-sm" id="applyUnitHwBtn" data-unit-hw="${esc(guide.homework)}">
                    ＋ Ödev Kutusuna Aktar
                  </button>
                </div>
              `
                  : ''
              }
            </div>
          `
              : ''
          }

          <!-- Objectives & Detailed 45-Minute Interactive Lesson Flow -->
          <div class="mt-18">
            <div style="background:var(--bg);border:1px solid var(--border);border-radius:var(--radius-md);padding:14px 16px;margin-bottom:14px;">
              <div style="font-weight:800;font-size:0.88rem;margin-bottom:8px;">🎯 MEB Ünite Kazanımları</div>
              <ul style="margin:0;padding-left:18px;font-size:0.86rem;color:var(--ink-secondary);line-height:1.65;">
                ${activeUnit.objectives.map((o) => `<li>${esc(o)}</li>`).join('')}
              </ul>
            </div>

            ${
              !store.studentMode
                ? `
              <div style="background:var(--bg);border:1px solid var(--border);border-radius:var(--radius-md);padding:14px 16px;">
                <div class="flex-between" style="margin-bottom:10px;">
                  <div style="font-weight:800;font-size:0.9rem;">⏱ Detaylı 45 Dakikalık Birebir Ders Akışı</div>
                  <span class="small muted">Her aşamadan doğrudan araca geçebilirsin</span>
                </div>
                <div class="lesson-timeline">
                  ${activeUnit.lessonFlow
                    .map((step) => {
                      if (typeof step === 'string') {
                        return `<div class="timeline-step"><div class="small">${esc(step)}</div></div>`;
                      }
                      const tabLabel = step.launchTab ? TAB_LABELS[step.launchTab] || 'Aç →' : '';
                      return `
                        <div class="timeline-step">
                          <div class="timeline-time">${esc(step.time)}</div>
                          <div class="timeline-body">
                            <div class="flex-between" style="gap:8px;">
                              <strong style="font-size:0.9rem;">${esc(step.stage)}</strong>
                              ${
                                step.launchTab
                                  ? `<button type="button" class="pill-btn" style="font-size:0.74rem;padding:4px 10px;min-height:30px;" data-launch-unit="${esc(activeUnit.id)}" data-target-tab="${esc(step.launchTab)}">${tabLabel}</button>`
                                  : ''
                              }
                            </div>
                            <div class="small" style="margin-top:4px;"><strong>👩‍🏫 Öğretmen:</strong> ${esc(step.teacherAction)}</div>
                            <div class="small muted" style="margin-top:2px;"><strong>🎒 Öğrenci:</strong> ${esc(step.studentAction)}</div>
                          </div>
                        </div>
                      `;
                    })
                    .join('')}
                </div>
              </div>
            `
                : `
              <div style="background:var(--bg);border:1px solid var(--border);border-radius:var(--radius-md);padding:16px;text-align:center;">
                <div style="font-size:1.8rem;">🎯</div>
                <div style="font-weight:700;margin-top:4px;">Öğrenci Ekranı Modu Açık</div>
                <div class="small muted">Öğretmen anlatım notları ve cevaplar gizlendi; tahta özeti ve kelimeler derse hazır!</div>
              </div>
            `
            }
          </div>
        </section>

        <!-- Unit Target Vocabulary Preview (Editorial Medallion Tiles — Tap any word for Spotlight Slide!) -->
        <section class="panel">
          <div class="panel-header">
            <div>
              <h3 class="panel-title">📚 Ünite Hedef Kelimeleri (${unitCards.length} Kelime)</h3>
              <span class="small muted">Herhangi bir kelime kartına dokunarak doğrudan tablet Sahne Sunumunu açabilirsin</span>
            </div>
            <div class="flex-row">
              <button type="button" class="btn btn-primary btn-sm" data-launch-unit="${esc(activeUnit.id)}" data-target-tab="vocab">🖥️ Sahne Sunumunu Aç →</button>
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
                          ${isKnown ? '✓ Öğrenildi' : isRetry ? '🔁 Tekrar' : '🖥️ Sahnede Sun →'}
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

export function bindPlanTabEvents({ container, band, student, store, saveTeacherStore, revealedCcqs, onSelectUnit, onLaunchUnit, onOpenWordInSpotlight, onPrintWorksheet, notify, rerender }) {
  container.querySelectorAll('[data-plan-unit]').forEach((btn) => {
    btn.addEventListener('click', () => onSelectUnit(btn.dataset.planUnit));
  });

  container.querySelectorAll('[data-launch-unit]').forEach((btn) => {
    btn.addEventListener('click', () => onLaunchUnit(btn.dataset.launchUnit, btn.dataset.targetTab || 'vocab'));
  });

  container.querySelectorAll('[data-plan-spot-word]').forEach((btn) => {
    btn.addEventListener('click', () => onOpenWordInSpotlight(btn.dataset.planSpotUnit, btn.dataset.planSpotWord));
  });

  container.querySelectorAll('[data-toggle-ccq]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.toggleCcq;
      if (revealedCcqs.has(key)) revealedCcqs.delete(key);
      else revealedCcqs.add(key);
      rerender(false);
    });
  });

  container.querySelector('#applyUnitHwBtn')?.addEventListener('click', (e) => {
    const hw = e.currentTarget.dataset.unitHw;
    if (!hw) return;
    student.homeworkText = student.homeworkText ? `${student.homeworkText}\n• ${hw}` : `• ${hw}`;
    saveTeacherStore(store);
    notify('🏠 Ünite ödevi öğrencinin Rapor & Ödev kutusuna eklendi!', 'xp');
  });

  container.querySelector('#printUnitWorksheetBtn')?.addEventListener('click', () => onPrintWorksheet());
}

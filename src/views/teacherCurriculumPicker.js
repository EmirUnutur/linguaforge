/**
 * Visual Grade (3–8) & Unit Navigator Modal
 * Lets users jump across all 6 grades and 54 MEB units in 2 clean taps.
 */
import { TEACHER_BANDS, getTeacherBand } from '../data/teacherCurriculum.js';
import { esc } from '../engine/ui.js';

export function openCurriculumPickerModal({
  openModal,
  closeModal,
  activeBandId,
  activeUnitId,
  student,
  getAllCardsForBand,
  onPick,
}) {
  let previewBandId = activeBandId;

  function renderPicker() {
    const band = getTeacherBand(previewBandId);
    const allCards = getAllCardsForBand(band, student);
    const totalKnown = allCards.filter((c) => student.knownCardIds.includes(c.id)).length;

    const body = openModal(
      '🏫 Sınıf & Ünite Seç',
      `
        <div class="picker-shell">
          <!-- Step 1: 6 Grade Pills -->
          <div class="picker-grade-grid" role="tablist" aria-label="Sınıf seçimi">
            ${TEACHER_BANDS.map(
              (b) => `
              <button
                type="button"
                class="picker-grade-pill ${b.id === previewBandId ? 'active' : ''}"
                data-pick-grade="${esc(b.id)}"
              >
                <span class="picker-grade-num">${esc(b.shortLabel)}</span>
                <span class="level-badge ${b.colorClass}">${esc(b.cefr)}</span>
              </button>
            `
            ).join('')}
          </div>

          <!-- Selected Grade Summary Bar -->
          <div class="picker-grade-meta">
            <div>
              <strong>${esc(band.title)}</strong>
              <span class="small muted"> · ${band.units.length} Ünite · ${totalKnown}/${allCards.length} öğrenilen kelime</span>
            </div>
            <button
              type="button"
              class="pill-btn ${previewBandId === activeBandId && activeUnitId === 'ALL' ? 'btn-soft' : ''}"
              data-pick-unit="ALL"
            >
              🌐 Tüm Üniteler
            </button>
          </div>

          <!-- Step 2: Visual 2-Column Unit Cards -->
          <div class="picker-unit-grid">
            ${band.units
              .map((u) => {
                const uCards = allCards.filter((c) => c.unitId === u.id);
                const uKnown = uCards.filter((c) => student.knownCardIds.includes(c.id)).length;
                const pct = uCards.length ? Math.round((uKnown / uCards.length) * 100) : 0;
                const isSelected = previewBandId === activeBandId && activeUnitId === u.id;
                return `
                  <button
                    type="button"
                    class="picker-unit-card ${isSelected ? 'active' : ''}"
                    data-pick-unit="${esc(u.id)}"
                  >
                    <div class="picker-unit-top">
                      <span class="picker-unit-emoji" aria-hidden="true">${u.emoji}</span>
                      <div class="picker-unit-titles">
                        <div class="picker-unit-kicker">Ünite ${u.number}</div>
                        <div class="picker-unit-en">${esc(u.title)}</div>
                        <div class="picker-unit-tr">${esc(u.trTitle)}</div>
                      </div>
                    </div>
                    <div class="unit-mini-progress">
                      <div class="unit-mini-bar"><div style="width:${pct}%"></div></div>
                      <span>${uKnown}/${uCards.length}</span>
                    </div>
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>
      `,
      { wide: true }
    );

    body.querySelectorAll('[data-pick-grade]').forEach((btn) => {
      btn.addEventListener('click', () => {
        previewBandId = btn.dataset.pickGrade;
        renderPicker();
      });
    });

    body.querySelectorAll('[data-pick-unit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pickedUnit = btn.dataset.pickUnit;
        closeModal();
        onPick(previewBandId, pickedUnit);
      });
    });
  }

  renderPicker();
}

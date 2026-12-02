/**
 * Progressive Disclosure — Right Slide-Over Classroom Utility Drawer
 * Keeps Student Profiles, Live Timer, Quick Stars, Summary, Homework,
 * WhatsApp Copy, PDF Print & Lesson History 1 tap away without cluttering the lesson stage.
 */
import { TEACHER_BANDS } from '../data/teacherCurriculum.js';
import { esc } from '../engine/ui.js';

const QUICK_HOMEWORK = [
  "Tekrar listesindeki kelimeleri 1'er İngilizce cümle içinde kullan.",
  'Bugünkü ünitenin 5 kelimesini deftere yazıp anlamlarını kapatarak tekrar et.',
  'Derste çalıştığımız diyaloğu 4 satır yazılı olarak tamamla.',
  'Bugünkü kalıplarla kendi hayatından 3 İngilizce cümle kur.',
];

export function renderClassroomDrawer({
  drawerEl,
  drawerBackdropEl,
  store,
  band,
  student,
  ui,
  formatTimer,
  getAllCardsForBand,
  onClose,
  onSelectStudent,
  onToggleAddStudent,
  onCreateStudent,
  onDeleteStudent,
  onAddStar,
  onToggleTimer,
  onResetTimer,
  onHomeworkChange,
  onNoteChange,
  onQuickHomework,
  onCopyReport,
  onPrintWorksheet,
  onSaveHistory,
  onResetLesson,
  onDeleteLog,
}) {
  const allCards = getAllCardsForBand(band, student);
  const knownCards = allCards.filter((c) => student.knownCardIds.includes(c.id));
  const retryCards = allCards.filter((c) => student.retryCardIds.includes(c.id));
  const solvedEx = band.exercises.filter((e) => student.solvedExerciseIds.includes(e.id));
  const solvedBuilders = band.builders.filter((b) => student.solvedBuilderIds.includes(b.id));

  drawerEl.classList.remove('hidden');
  drawerBackdropEl.classList.remove('hidden');

  drawerEl.innerHTML = `
    <div class="drawer-header">
      <div>
        <div class="drawer-kicker">${esc(band.shortLabel)} · ${esc(band.cefr)}</div>
        <h3 class="drawer-title">👤 ${esc(student.name)} · Ders Araçları</h3>
      </div>
      <button type="button" class="icon-btn" id="closeDrawerBtn" aria-label="Paneli kapat">✕</button>
    </div>

    <div class="drawer-scroll">
      <!-- Student Profile Switcher -->
      <section class="drawer-section">
        <div class="drawer-label">Öğrenci Profili</div>
        <div class="flex-row" style="gap:8px;">
          <select class="select-input" id="drawerStudentSelect" aria-label="Aktif öğrenci profili" style="flex:1;min-width:0;font-weight:700;">
            ${store.students
              .map((s) => {
                const sb = TEACHER_BANDS.find((b) => b.id === s.bandId) || TEACHER_BANDS[0];
                return `<option value="${esc(s.id)}" ${s.id === student.id ? 'selected' : ''}>👤 ${esc(s.name)} (${esc(sb.shortLabel)})</option>`;
              })
              .join('')}
          </select>
          <button type="button" class="pill-btn" id="drawerAddStudentToggle">＋ Yeni</button>
        </div>

        ${
          ui.showAddStudentForm
            ? `
          <form id="drawerAddStudentForm" class="drawer-subform">
            <input type="text" class="text-input" name="name" placeholder="Öğrenci adı (ör. Mert, Ece...)" required />
            <select class="select-input" name="bandId">
              ${TEACHER_BANDS.map((b) => `<option value="${esc(b.id)}" ${b.id === band.id ? 'selected' : ''}>${esc(b.title)}</option>`).join('')}
            </select>
            <div class="flex-row" style="justify-content:space-between;">
              <button type="submit" class="btn btn-primary btn-sm">✓ Oluştur</button>
              ${
                store.students.length > 1
                  ? `<button type="button" class="btn btn-danger-soft btn-sm" id="drawerDeleteStudentBtn">🗑 ${esc(student.name)} Sil</button>`
                  : ''
              }
            </div>
          </form>
        `
            : ''
        }
      </section>

      <!-- Live Timer & Quick Stars -->
      <section class="drawer-section">
        <div class="drawer-dual-row">
          <div class="drawer-metric-box">
            <div class="drawer-label">Yıldızlar</div>
            <div class="drawer-star-row">
              <span class="star-count" id="drawerStarDisplay">⭐ ${student.stars}</span>
              <div class="flex-row" style="gap:4px;">
                <button type="button" class="btn btn-soft btn-sm" data-drawer-star="1">+1</button>
                <button type="button" class="btn btn-primary btn-sm" data-drawer-star="3">+3</button>
              </div>
            </div>
          </div>

          <div class="drawer-metric-box">
            <div class="drawer-label">Ders Sayacı</div>
            <div class="drawer-star-row">
              <span class="timer-readout" id="drawerTimerReadout">⏱ ${formatTimer(ui.timerSecondsLeft)}</span>
              <div class="flex-row" style="gap:4px;">
                <button type="button" class="icon-btn" id="drawerTimerToggle" title="Başlat / Duraklat">${ui.timerRunning ? '⏸' : '▶'}</button>
                <button type="button" class="icon-btn" id="drawerTimerReset" title="Sıfırla (40 / 50 dk)">↺</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Session Stats & Retry Words -->
      <section class="drawer-section">
        <div class="drawer-label">Bugünkü İlerleme</div>
        <div class="drawer-stat-grid">
          <div class="drawer-stat-chip"><span>✅ Kelime</span><strong>${knownCards.length}</strong></div>
          <div class="drawer-stat-chip"><span>🎲 Test</span><strong>${solvedEx.length}</strong></div>
          <div class="drawer-stat-chip"><span>🧩 Cümle</span><strong>${solvedBuilders.length}</strong></div>
          <div class="drawer-stat-chip"><span>🔁 Tekrar</span><strong>${retryCards.length}</strong></div>
        </div>

        ${
          retryCards.length
            ? `
          <div style="margin-top:10px;">
            <div class="small muted" style="font-weight:700;margin-bottom:6px;">Tekrar Listesi:</div>
            <div class="flex-row" style="gap:5px;">
              ${retryCards.slice(0, 12).map((c) => `<span class="tag-chip">${c.emoji} ${esc(c.en)}</span>`).join('')}
            </div>
          </div>
        `
            : ''
        }
      </section>

      <!-- Homework, Notes & Share/Print -->
      <section class="drawer-section">
        <div class="drawer-label">Ev Ödevi & Ders Notu</div>
        <div class="flex-row" style="gap:5px;margin-bottom:8px;">
          ${QUICK_HOMEWORK.map(
            (hw, i) => `<button type="button" class="pill-btn" style="font-size:0.74rem;padding:4px 9px;min-height:30px;" data-drawer-qhw="${i}">＋ ${esc(hw.slice(0, 26))}…</button>`
          ).join('')}
        </div>
        <textarea class="textarea-input" id="drawerHwInput" style="min-height:66px;margin-bottom:8px;" placeholder="Ders sonrası kısa ödev...">${esc(student.homeworkText)}</textarea>
        <textarea class="textarea-input" id="drawerNoteInput" style="min-height:60px;" placeholder="Ders notu (opsiyonel)...">${esc(student.teacherNotes)}</textarea>

        <div class="drawer-action-grid">
          <button type="button" class="btn btn-primary btn-sm" id="drawerCopyReportBtn">📋 WhatsApp Özeti</button>
          <button type="button" class="btn btn-soft btn-sm" id="drawerPrintPdfBtn">🖨️ PDF Kağıdı</button>
          <button type="button" class="btn btn-secondary btn-sm" id="drawerSaveHistoryBtn">💾 Geçmişe Kaydet</button>
          <button type="button" class="btn btn-danger-soft btn-sm" id="drawerResetLessonBtn">✨ Yeni Ders</button>
        </div>
      </section>

      <!-- Collapsible Lesson History -->
      <section class="drawer-section">
        <details ${student.lessonHistory.length > 0 ? '' : ''}>
          <summary class="drawer-summary-toggle">🗂️ Ders Geçmişi (${student.lessonHistory.length})</summary>
          <div style="margin-top:10px;display:flex;flex-direction:column;gap:8px;">
            ${
              student.lessonHistory.length === 0
                ? `<div class="small muted">Henüz kayıtlı ders yok.</div>`
                : student.lessonHistory
                    .map(
                      (h) => `
                    <div class="vocab-row-card" style="padding:10px 12px;">
                      <div class="flex-between">
                        <div class="flex-row" style="gap:6px;">
                          <strong class="small">📅 ${esc(h.date)}</strong>
                          <span class="tag-chip accent">${esc(h.bandLabel)}</span>
                          <span class="small" style="font-weight:700;">⭐ ${h.stars}</span>
                        </div>
                        <button type="button" class="btn btn-danger-soft btn-sm" style="padding:3px 8px;min-height:28px;" data-drawer-dellog="${esc(h.id)}">Sil</button>
                      </div>
                      <div class="small muted">✅ ${h.masteredCount} kelime · 🎲 ${h.solvedCount} test</div>
                      ${h.homework ? `<div class="small"><strong>Ödev:</strong> ${esc(h.homework)}</div>` : ''}
                    </div>
                  `
                    )
                    .join('')
            }
          </div>
        </details>
      </section>
    </div>
  `;

  drawerEl.querySelector('#closeDrawerBtn')?.addEventListener('click', onClose);
  drawerEl.querySelector('#drawerStudentSelect')?.addEventListener('change', (e) => onSelectStudent(e.target.value));
  drawerEl.querySelector('#drawerAddStudentToggle')?.addEventListener('click', onToggleAddStudent);
  drawerEl.querySelector('#drawerAddStudentForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    onCreateStudent({ name: String(fd.get('name')), bandId: String(fd.get('bandId')) });
  });
  drawerEl.querySelector('#drawerDeleteStudentBtn')?.addEventListener('click', onDeleteStudent);

  drawerEl.querySelectorAll('[data-drawer-star]').forEach((btn) => {
    btn.addEventListener('click', () => onAddStar(Number(btn.dataset.drawerStar) || 1));
  });
  drawerEl.querySelector('#drawerTimerToggle')?.addEventListener('click', onToggleTimer);
  drawerEl.querySelector('#drawerTimerReset')?.addEventListener('click', onResetTimer);

  drawerEl.querySelectorAll('[data-drawer-qhw]').forEach((btn) => {
    btn.addEventListener('click', () => onQuickHomework(QUICK_HOMEWORK[Number(btn.dataset.drawerQhw)]));
  });
  drawerEl.querySelector('#drawerHwInput')?.addEventListener('input', (e) => onHomeworkChange(e.target.value));
  drawerEl.querySelector('#drawerNoteInput')?.addEventListener('input', (e) => onNoteChange(e.target.value));

  drawerEl.querySelector('#drawerCopyReportBtn')?.addEventListener('click', onCopyReport);
  drawerEl.querySelector('#drawerPrintPdfBtn')?.addEventListener('click', onPrintWorksheet);
  drawerEl.querySelector('#drawerSaveHistoryBtn')?.addEventListener('click', onSaveHistory);
  drawerEl.querySelector('#drawerResetLessonBtn')?.addEventListener('click', onResetLesson);
  drawerEl.querySelectorAll('[data-drawer-dellog]').forEach((btn) => {
    btn.addEventListener('click', () => onDeleteLog(btn.dataset.drawerDellog));
  });
}

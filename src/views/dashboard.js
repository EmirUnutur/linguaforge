/**
 * Dashboard View — Daily Goal Ring, Quests, CEFR Mastery, 7-Day Activity & Quick Launch
 */
import { getRankInfo, getTodayXp, getLast7DaysActivity } from '../engine/storage.js';
import { getMasteryStatus, isCardDue } from '../engine/srs.js';
import { CLOZE_DATA } from '../data/cloze.js';
import { EXPRESSIONS_DATA, ERROR_SPOTTING_DATA } from '../data/expressions.js';
import { READINGS_DATA } from '../data/readings.js';
import { getTeacherTotals } from '../data/teacherCurriculum.js';
import { esc } from '../engine/ui.js';

export function renderDashboard(container, ctx) {
  const { state, allSentences, allVocab, navigate, openTeacher } = ctx;
  const tTotals = getTeacherTotals();
  const todayXp = getTodayXp(state);
  const goalPct = Math.min(100, Math.round((todayXp / state.dailyGoal) * 100));
  const rank = getRankInfo(state.xp);
  const days = getLast7DaysActivity(state);
  const maxDayXp = Math.max(state.dailyGoal, ...days.map((d) => d.xp), 60);

  const dueSentences = allSentences.filter((c) => isCardDue(state.srs[c.id])).length;
  const dueVocab = allVocab.filter((c) => isCardDue(state.srs[c.id])).length;
  const totalDue = dueSentences + dueVocab;

  const allStudyCards = [...allSentences, ...allVocab];
  const masteredTotal = allStudyCards.filter((c) => getMasteryStatus(state.srs[c.id]) === 'mastered').length;
  const learningTotal = allStudyCards.filter((c) => getMasteryStatus(state.srs[c.id]) === 'learning').length;

  const levelBreakdown = ['B1', 'B2', 'C1'].map((lvl) => {
    const items = allStudyCards.filter((c) => c.level === lvl);
    const touched = items.filter((c) => {
      const st = getMasteryStatus(state.srs[c.id]);
      return st === 'learning' || st === 'mastered';
    }).length;
    const mastered = items.filter((c) => getMasteryStatus(state.srs[c.id]) === 'mastered').length;
    const pct = items.length ? Math.round(((touched * 0.5 + mastered * 0.5) / items.length) * 100) : 0;
    return { lvl, total: items.length, touched, mastered, pct };
  });

  const q = state.dailyQuests;
  const quests = [
    { key: 'sentences', title: '5 B1–C1 cümlesini İngilizceye çevir', cur: Math.min(5, q.sentences), max: 5, done: q.sentences >= 5 },
    { key: 'vocab', title: '8 Oxford 5000 / AWL kelime kartı çalış', cur: Math.min(8, q.vocab), max: 8, done: q.vocab >= 8 },
    { key: 'clozeOrTrap', title: '5 Bağlam (Cloze) veya Tuzak Avı sorusu çöz', cur: Math.min(5, q.clozeOrTrap), max: 5, done: q.clozeOrTrap >= 5 },
  ];

  // Goal ring SVG math
  const r = 49;
  const circ = 2 * Math.PI * r;
  const offset = circ - (goalPct / 100) * circ;

  container.innerHTML = `
    <section class="hero-banner">
      <div>
        <div class="hero-kicker">${rank.current.badge} ${esc(rank.current.name)} · B1 → C1 Aktif Öğrenme</div>
        <h2 class="hero-title">Pasif ezber yerine aktif üretimle ustalaş.</h2>
        <p class="hero-desc">
          Türkçe cümleleri doğal B1–C1 İngilizceye çevir, anlık kelime bazlı fark analizi al ve SM-2 aralıklı tekrar (SRS) algoritmasıyla kalıcı hafızaya taşı.
        </p>
        <div class="hero-actions">
          <button class="btn btn-primary" data-go="sentences">
            ⇄ Cümle Çevirisine Başla ${dueSentences ? `(${dueSentences} tekrar)` : ''}
          </button>
          <button class="btn btn-secondary" data-go="sprint">
            ⚡ 10 Soruluk Karma Sprint
          </button>
          <button class="btn btn-soft" data-go="vocabulary">
            ❖ Kelime Kartları ${dueVocab ? `(${dueVocab} tekrar)` : ''}
          </button>
          ${
            (state.errorNotebook || []).length
              ? `<button class="btn btn-danger-soft" data-go="studio">📓 Hata Defteri (${state.errorNotebook.length})</button>`
              : ''
          }
        </div>
      </div>

      <div class="goal-ring-wrap">
        <div class="goal-ring">
          <svg viewBox="0 0 116 116">
            <circle cx="58" cy="58" r="${r}" fill="none" stroke="var(--border)" stroke-width="9"></circle>
            <circle
              cx="58" cy="58" r="${r}" fill="none"
              stroke="url(#goalGrad)" stroke-width="9" stroke-linecap="round"
              stroke-dasharray="${circ.toFixed(1)}"
              stroke-dashoffset="${offset.toFixed(1)}"
            ></circle>
            <defs>
              <linearGradient id="goalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="var(--b1)" />
                <stop offset="50%" stop-color="var(--b2)" />
                <stop offset="100%" stop-color="var(--c1)" />
              </linearGradient>
            </defs>
          </svg>
          <div class="goal-ring-center">
            <div class="goal-ring-value">${todayXp}</div>
            <div class="goal-ring-label">/ ${state.dailyGoal} XP</div>
          </div>
        </div>
        <div class="small muted">Günlük Hedef (%${goalPct})</div>
      </div>
    </section>

    <!-- Teacher Area Entry Banner (1-on-1 Primary & Middle School Studio) -->
    <section class="teacher-entry-banner mb-16">
      <div class="teacher-entry-info">
        <div class="flex-row" style="margin-bottom:6px;">
          <span class="tag-chip accent">👩‍🏫 Öğretmen Alanı · A1 → B1</span>
          <span class="small muted">${tTotals.grades} Sınıf · ${tTotals.units} MEB Ünitesi · ${tTotals.flashcards} Hedef Kelime · ${tTotals.exercises} Kutu/Test</span>
        </div>
        <h3 style="margin:0 0 5px;font-size:1.15rem;font-weight:800;">İlkokul & Ortaokul Birebir Ders Stüdyosu (3–8. Sınıf · MEB)</h3>
        <p class="small muted" style="margin:0;">
          Kişisel B1–C1 çalışmandan tamamen bağımsız! MEB müfredatına uyumlu detaylı konu anlatımları, 5 modlu Kelime Öğrenme Stüdyosu, çoklu öğrenci profilleri, Beyaz Tahta, Kutu Oyunu, PDF çalışma kağıdı ve WhatsApp raporu.
        </p>
      </div>
      <div class="teacher-entry-actions">
        <div class="flex-row" style="gap:6px;">
          <button type="button" class="pill-btn" data-open-teacher="grade-3">🏫 3. Sınıf</button>
          <button type="button" class="pill-btn" data-open-teacher="grade-4">📏 4. Sınıf</button>
          <button type="button" class="pill-btn" data-open-teacher="grade-5">📅 5. Sınıf</button>
          <button type="button" class="pill-btn" data-open-teacher="grade-6">🏙️ 6. Sınıf</button>
          <button type="button" class="pill-btn" data-open-teacher="grade-7">🪐 7. Sınıf</button>
          <button type="button" class="pill-btn" data-open-teacher="grade-8">🎯 8. Sınıf (LGS)</button>
        </div>
        <button type="button" class="btn btn-primary" data-open-teacher="">👩‍🏫 Öğretmen Alanına Geç →</button>
      </div>
    </section>

    <section class="grid-4 mb-16">
      <div class="stat-tile">
        <div class="stat-tile-label">Günlük Seri</div>
        <div class="stat-tile-value">🔥 ${state.streak} gün</div>
        <div class="stat-tile-sub">En iyi kombo: ${state.stats.bestCombo}x</div>
      </div>
      <div class="stat-tile">
        <div class="stat-tile-label">Tekrar Bekleyen (SRS)</div>
        <div class="stat-tile-value">${totalDue} kart</div>
        <div class="stat-tile-sub">${dueSentences} cümle · ${dueVocab} kelime</div>
      </div>
      <div class="stat-tile">
        <div class="stat-tile-label">Ustalaşılan & Öğrenilen</div>
        <div class="stat-tile-value">${masteredTotal} / ${allStudyCards.length}</div>
        <div class="stat-tile-sub">+${learningTotal} kart aktif süreçte</div>
      </div>
      <div class="stat-tile">
        <div class="stat-tile-label">Toplam Deneyim</div>
        <div class="stat-tile-value">${state.xp} XP</div>
        <div class="stat-tile-sub">${rank.next ? `${rank.next.minXp - state.xp} XP → ${rank.next.name}` : 'Maksimum rütbe!'}</div>
      </div>
    </section>

    <section class="grid-2 mb-16">
      <div class="panel">
        <div class="panel-header">
          <h3 class="panel-title">Günlük Görevler</h3>
          <span class="tag-chip accent">Her görev +40 XP bonus</span>
        </div>
        <div class="quest-list">
          ${quests
            .map(
              (item) => `
            <div class="quest-item ${item.done ? 'done' : ''}">
              <div class="quest-check">${item.done ? '✓' : ''}</div>
              <div class="quest-info">
                <div class="quest-title">${esc(item.title)}</div>
                <div class="quest-bar">
                  <div class="quest-bar-fill" style="width:${Math.round((item.cur / item.max) * 100)}%"></div>
                </div>
              </div>
              <div class="quest-xp">${item.cur}/${item.max}</div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>

      <div class="panel">
        <div class="panel-header">
          <h3 class="panel-title">Son 7 Günlük Tempo</h3>
          <span class="small muted">Hedef: ${state.dailyGoal} XP/gün</span>
        </div>
        <div class="activity-bars">
          ${days
            .map((d) => {
              const h = d.xp > 0 ? Math.max(10, Math.round((d.xp / maxDayXp) * 100)) : 3;
              return `
                <div class="bar-col" title="${d.key}: ${d.xp} XP">
                  <div class="small muted" style="font-size:0.68rem;">${d.xp || ''}</div>
                  <div class="bar-track">
                    <div class="bar-fill" style="height:${h}%; opacity:${d.xp ? 1 : 0.25}"></div>
                  </div>
                  <div class="bar-day" style="${d.isToday ? 'color:var(--primary);font-weight:800;' : ''}">${d.label}</div>
                </div>
              `;
            })
            .join('')}
        </div>
      </div>
    </section>

    <section class="panel mb-16">
      <div class="panel-header">
        <h3 class="panel-title">CEFR Seviye İlerlemesi (B1 → C1)</h3>
        <span class="small muted">Oxford 3000/5000 · Academic Word List · Cambridge CEFR</span>
      </div>
      <div class="grid-3">
        ${levelBreakdown
          .map(
            (b) => `
          <div style="background:var(--bg);border:1px solid var(--border);border-radius:var(--radius-md);padding:15px 16px;">
            <div class="flex-between mb-16" style="margin-bottom:8px;">
              <span class="level-badge level-${b.lvl}">${b.lvl}</span>
              <span class="small muted">${b.mastered} ustalaşıldı / ${b.total} kart</span>
            </div>
            <div class="xp-bar-track" style="height:8px;">
              <div class="xp-bar-fill" style="width:${b.pct}%"></div>
            </div>
            <div class="small muted mt-12" style="margin-top:8px;">
              ${
                b.lvl === 'B1'
                  ? 'Günlük akıcılık, bağlaçlar, koşul ve zaman uyumu'
                  : b.lvl === 'B2'
                  ? 'İş & akademik geçiş, mixed conditionals, collocations'
                  : 'Devrik yapılar, cleft cümleler, nüanslı C1 söz varlığı'
              }
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    </section>

    <section>
      <div class="panel-header">
        <h3 class="panel-title">Tüm Çalışma Alanları</h3>
        <span class="small muted">Anki · Clozemaster · Lingvist · Readlang · Quizlet · British Council ilhamıyla</span>
      </div>
      <div class="grid-3">
        <button class="module-card" data-go="sentences">
          <div class="module-card-top">
            <div class="module-icon">⇄</div>
            <span class="tag-chip">${allSentences.length} Cümle</span>
          </div>
          <div class="module-title">Cümle Çeviri Stüdyosu</div>
          <div class="module-desc">Türkçe → İngilizce yazarak çeviri (akıllı fark analizi), kelime bloğuyla cümle kurma ve 3D SRS kartlar.</div>
        </button>

        <button class="module-card" data-go="vocabulary">
          <div class="module-card-top">
            <div class="module-icon">❖</div>
            <span class="tag-chip">${allVocab.length} Kelime</span>
          </div>
          <div class="module-title">B1–C1 Kelime Laboratuvarı</div>
          <div class="module-desc">Oxford 5000 & AWL kelimeleri: 3D SRS kartlar, aktif yazarak hatırlama ve zamana karşı Hız Eşleştirme.</div>
        </button>

        <button class="module-card" data-go="cloze">
          <div class="module-card-top">
            <div class="module-icon">◫</div>
            <span class="tag-chip">${CLOZE_DATA.length} Cloze · ${ERROR_SPOTTING_DATA.length} Tuzak</span>
          </div>
          <div class="module-title">Bağlam & Türkçe Tuzak Avı</div>
          <div class="module-desc">Clozemaster tarzı bağlamda boşluk doldurma + Türklerin sık yaptığı false friend/edat hatalarını yakalama.</div>
        </button>

        <button class="module-card" data-go="expressions">
          <div class="module-card-top">
            <div class="module-icon">✦</div>
            <span class="tag-chip">${EXPRESSIONS_DATA.length} Kalıp</span>
          </div>
          <div class="module-title">Deyim, Phrasal Verb & Collocation</div>
          <div class="module-desc">B1–C1 doğal ifadeler (come up with, stem from, hit the nail on the head, stark contrast) ve hızlı test.</div>
        </button>

        <button class="module-card" data-go="media">
          <div class="module-card-top">
            <div class="module-icon">◎</div>
            <span class="tag-chip">${READINGS_DATA.length} Makale</span>
          </div>
          <div class="module-title">Etkileşimli Okuma (Readlang)</div>
          <div class="module-desc">Tıklanabilir sözlüklü B1–C1 makaleler (+ tek tıkla kartlarına ekle) ve okuduğunu anlama testleri.</div>
        </button>

        <button class="module-card" data-go="studio">
          <div class="module-card-top">
            <div class="module-icon">＋</div>
            <span class="tag-chip">${state.customSentences.length + state.customVocab.length} Özel</span>
          </div>
          <div class="module-title">Kendi Kartların & Rozetler</div>
          <div class="module-desc">Kendi B1–C1 cümle veya kelimelerini ekle, başarımlarını incele ve verilerini JSON olarak yedekle.</div>
        </button>
      </div>
    </section>
  `;

  container.querySelectorAll('[data-go]').forEach((btn) => {
    btn.addEventListener('click', () => navigate(btn.dataset.go));
  });

  container.querySelectorAll('[data-open-teacher]').forEach((btn) => {
    btn.addEventListener('click', () => openTeacher(btn.dataset.openTeacher || null));
  });
}

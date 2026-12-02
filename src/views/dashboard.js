/**
 * Dashboard View — Clean Dual-World Editorial Portal
 * Clear top-level access to both:
 *   1) 🏫 3–8. Sınıf Ders Stüdyosu (A1 → B1 · 6 Grades · 54 Units)
 *   2) 🎓 B1 → C1 Kişisel Çalışma (Daily Goal Ring, Quests, CEFR Progress & Modules)
 */
import { getRankInfo, getTodayXp, getLast7DaysActivity } from '../engine/storage.js';
import { getMasteryStatus, isCardDue } from '../engine/srs.js';
import { CLOZE_DATA } from '../data/cloze.js';
import { EXPRESSIONS_DATA, ERROR_SPOTTING_DATA } from '../data/expressions.js';
import { READINGS_DATA } from '../data/readings.js';
import { TEACHER_BANDS, getTeacherTotals } from '../data/teacherCurriculum.js';
import { getGrammarTotals } from '../data/grammarData.js';
import { esc } from '../engine/ui.js';

export function renderDashboard(container, ctx) {
  const { state, allSentences, allVocab, navigate, openTeacher } = ctx;
  const tTotals = getTeacherTotals();
  const gTotals = getGrammarTotals();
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
    return { lvl, total: items.length, mastered, pct };
  });

  const q = state.dailyQuests;
  const quests = [
    { key: 'sentences', title: '5 cümleyi İngilizceye çevir', cur: Math.min(5, q.sentences), max: 5, done: q.sentences >= 5 },
    { key: 'vocab', title: '8 kelime kartı çalış', cur: Math.min(8, q.vocab), max: 8, done: q.vocab >= 8 },
    { key: 'clozeOrTrap', title: '5 Bağlam veya Tuzak Avı sorusu çöz', cur: Math.min(5, q.clozeOrTrap), max: 5, done: q.clozeOrTrap >= 5 },
  ];

  const r = 49;
  const circ = 2 * Math.PI * r;
  const offset = circ - (goalPct / 100) * circ;
  const gradeEmojis = ['🏫', '📏', '📅', '🏙️', '🪐', '🎯'];

  container.innerHTML = `
    <!-- 1. Quick Portal: 3–8. Sınıf Ders Stüdyosu (1-Tap Grade Entry) -->
    <section class="panel classroom-portal-card mb-16">
      <div class="flex-between" style="margin-bottom:14px;gap:12px;">
        <div>
          <div class="flex-row" style="gap:6px;margin-bottom:4px;">
            <span class="tag-chip accent">🏫 3–8. Sınıf Ders Stüdyosu · A1 → B1</span>
            <span class="small muted">${tTotals.units} Ünite · ${tTotals.flashcards} Kelime · ${tTotals.exercises} Alıştırma</span>
          </div>
          <h2 style="font-family:var(--font-serif);font-size:1.45rem;margin:0;line-height:1.2;">Sınıfını seç, konuya hemen başla.</h2>
        </div>
        <div class="flex-row" style="gap:8px;">
          <button type="button" class="btn btn-soft btn-sm" data-go="grammar">📐 Dilbilgisi (${gTotals.topics} Konu)</button>
          <button type="button" class="btn btn-primary btn-sm" data-open-teacher="">Ders Stüdyosunu Aç →</button>
        </div>
      </div>

      <div class="grade-portal-grid">
        ${TEACHER_BANDS.map(
          (b, i) => `
          <button type="button" class="grade-portal-tile" data-open-teacher="${esc(b.id)}">
            <div class="flex-between" style="width:100%;">
              <span style="font-size:1.35rem;" aria-hidden="true">${gradeEmojis[i] || '📘'}</span>
              <span class="level-badge ${b.colorClass}">${esc(b.cefr)}</span>
            </div>
            <div class="grade-portal-name">${esc(b.shortLabel)}</div>
            <div class="small muted">${b.units.length} ünite · ${b.flashcards.length} kelime</div>
          </button>
        `
        ).join('')}
      </div>
    </section>

    <!-- 2. B1 -> C1 Personal Mastery Hero -->
    <section class="hero-banner mb-16">
      <div>
        <div class="hero-kicker">${rank.current.badge} ${esc(rank.current.name)} · B1 → C1 Kişisel Çalışma</div>
        <h2 class="hero-title">Aktif üretimle kalıcı İngilizce ustalaşması.</h2>
        <p class="hero-desc">
          Türkçe cümleleri doğal B1–C1 İngilizceye çevir, kelime bazlı fark analizi al ve akıllı tekrar sistemiyle hafızaya taşı.
        </p>
        <div class="hero-actions">
          <button type="button" class="btn btn-primary" data-go="sentences">
            ⇄ Cümle Çevirisi ${dueSentences ? `(${dueSentences})` : ''}
          </button>
          <button type="button" class="btn btn-soft" data-go="vocabulary">
            ❖ Kelime Kartları ${dueVocab ? `(${dueVocab})` : ''}
          </button>
          <button type="button" class="btn btn-secondary" data-go="sprint">
            ⚡ 10 Soruluk Sprint
          </button>
          ${
            (state.errorNotebook || []).length
              ? `<button type="button" class="btn btn-danger-soft" data-go="studio">📓 Hata Defteri (${state.errorNotebook.length})</button>`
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
              stroke="var(--primary)" stroke-width="9" stroke-linecap="round"
              stroke-dasharray="${circ.toFixed(1)}"
              stroke-dashoffset="${offset.toFixed(1)}"
            ></circle>
          </svg>
          <div class="goal-ring-center">
            <div class="goal-ring-value">${todayXp}</div>
            <div class="goal-ring-label">/ ${state.dailyGoal} XP</div>
          </div>
        </div>
        <div class="small muted">Günlük Hedef (%${goalPct})</div>
      </div>
    </section>

    <!-- 3. Flat Editorial KPI Strip -->
    <section class="grid-4 mb-16">
      <div class="stat-tile">
        <div class="stat-tile-label">Günlük Seri</div>
        <div class="stat-tile-value">🔥 ${state.streak} gün</div>
        <div class="stat-tile-sub">En iyi kombo: ${state.stats.bestCombo}x</div>
      </div>
      <div class="stat-tile">
        <div class="stat-tile-label">Tekrar Bekleyen</div>
        <div class="stat-tile-value">${totalDue} kart</div>
        <div class="stat-tile-sub">${dueSentences} cümle · ${dueVocab} kelime</div>
      </div>
      <div class="stat-tile">
        <div class="stat-tile-label">Ustalaşılan</div>
        <div class="stat-tile-value">${masteredTotal} / ${allStudyCards.length}</div>
        <div class="stat-tile-sub">+${learningTotal} kart aktif süreçte</div>
      </div>
      <div class="stat-tile">
        <div class="stat-tile-label">Toplam XP</div>
        <div class="stat-tile-value">${state.xp} XP</div>
        <div class="stat-tile-sub">${rank.next ? `${rank.next.minXp - state.xp} XP → ${rank.next.name}` : 'Maksimum rütbe!'}</div>
      </div>
    </section>

    <!-- 4. Quests & 7-Day Activity -->
    <section class="grid-2 mb-16">
      <div class="panel">
        <div class="panel-header">
          <h3 class="panel-title">Günlük Görevler</h3>
          <span class="tag-chip accent">+40 XP bonus</span>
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
                  <div class="small muted" style="font-size:0.72rem;">${d.xp || ''}</div>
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

    <!-- 5. Flattened CEFR Progress Band (Zero nested cards!) -->
    <section class="panel mb-16">
      <div class="panel-header">
        <h3 class="panel-title">CEFR Seviye İlerlemesi (B1 → C1)</h3>
        <span class="small muted">Oxford 5000 · Akademik Söz Varlığı</span>
      </div>
      <div class="cefr-band-grid">
        ${levelBreakdown
          .map(
            (b) => `
          <div class="cefr-band-col">
            <div class="flex-between" style="margin-bottom:8px;">
              <span class="level-badge level-${b.lvl}">${b.lvl}</span>
              <span class="small muted" style="font-variant-numeric:tabular-nums;">${b.mastered} / ${b.total}</span>
            </div>
            <div class="xp-bar-track" style="height:8px;">
              <div class="xp-bar-fill" style="width:${b.pct}%"></div>
            </div>
            <div class="small muted" style="margin-top:8px;">
              ${
                b.lvl === 'B1'
                  ? 'Günlük akıcılık, bağlaçlar ve zaman uyumu'
                  : b.lvl === 'B2'
                  ? 'İş & akademik geçiş, koşul yapıları ve kalıplar'
                  : 'Devrik yapılar, vurgulu cümleler ve C1 söz varlığı'
              }
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    </section>

    <!-- 6. All B1–C1 Modules -->
    <section>
      <div class="panel-header">
        <h3 class="panel-title">B1–C1 Çalışma Alanları</h3>
      </div>
      <div class="grid-3">
        <button type="button" class="module-card" data-go="grammar">
          <div class="module-card-top">
            <div class="module-icon">📐</div>
            <span class="tag-chip accent">${gTotals.topics} Konu · ${gTotals.exercises + gTotals.transforms} Alıştırma</span>
          </div>
          <div class="module-title">Dilbilgisi Stüdyosu (A1–B1)</div>
          <div class="module-desc">Tüm zamanlar, kipler ve cümle yapıları: detaylı anlatımlar, çekim tabloları, testler ve dönüşüm alıştırmaları.</div>
        </button>

        <button type="button" class="module-card" data-go="sentences">
          <div class="module-card-top">
            <div class="module-icon">⇄</div>
            <span class="tag-chip">${allSentences.length} Cümle</span>
          </div>
          <div class="module-title">Cümle Çeviri</div>
          <div class="module-desc">Türkçe → İngilizce aktif çeviri, C1 dönüştürme, cümle kurma ve 3D tekrar kartları.</div>
        </button>

        <button type="button" class="module-card" data-go="vocabulary">
          <div class="module-card-top">
            <div class="module-icon">❖</div>
            <span class="tag-chip">${allVocab.length} Kelime</span>
          </div>
          <div class="module-title">Kelime Laboratuvarı</div>
          <div class="module-desc">3D tekrar kartları, yazarak hatırlama, hız eşleştirme ve aranabilir sözlük.</div>
        </button>

        <button type="button" class="module-card" data-go="cloze">
          <div class="module-card-top">
            <div class="module-icon">◫</div>
            <span class="tag-chip">${CLOZE_DATA.length} Bağlam · ${ERROR_SPOTTING_DATA.length} Tuzak</span>
          </div>
          <div class="module-title">Bağlam & Tuzak Avı</div>
          <div class="module-desc">Cümle içi boşluk doldurma ve Türkçe kaynaklı yaygın hata yakalama.</div>
        </button>

        <button type="button" class="module-card" data-go="expressions">
          <div class="module-card-top">
            <div class="module-icon">✦</div>
            <span class="tag-chip">${EXPRESSIONS_DATA.length} Kalıp</span>
          </div>
          <div class="module-title">Deyim & Phrasal Verb</div>
          <div class="module-desc">Günlük ve iş İngilizcesi için doğal B1–C1 ifadeler ve hızlı bağlam testi.</div>
        </button>

        <button type="button" class="module-card" data-go="media">
          <div class="module-card-top">
            <div class="module-icon">◎</div>
            <span class="tag-chip">${READINGS_DATA.length} Makale</span>
          </div>
          <div class="module-title">Okuma Atölyesi</div>
          <div class="module-desc">Tıklanabilir sözlüklü B1–C1 makaleler ve okuduğunu anlama soruları.</div>
        </button>

        <button type="button" class="module-card" data-go="studio">
          <div class="module-card-top">
            <div class="module-icon">📓</div>
            <span class="tag-chip">${state.customSentences.length + state.customVocab.length} Özel</span>
          </div>
          <div class="module-title">Defter, Kartlar & Rozetler</div>
          <div class="module-desc">Hata defterin, kendi eklediğin kartlar, rozetlerin ve veri yedekleme.</div>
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

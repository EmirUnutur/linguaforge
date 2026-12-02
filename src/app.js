/**
 * LinguaForge — Main Application Controller
 */
import { SENTENCES_DATA } from './data/sentences.js';
import { VOCABULARY_DATA } from './data/vocabulary.js';
import { EXPRESSIONS_DATA } from './data/expressions.js';
import { TEACHER_BANDS } from './data/teacherCurriculum.js';
import { loadState, saveState, awardXp, recordSrsReview, logErrorEntry, getRankInfo, getTodayXp } from './engine/storage.js';
import { isCardDue } from './engine/srs.js';
import { playSfx } from './engine/audio.js';
import { esc, levelBadge } from './engine/ui.js';
import { renderDashboard } from './views/dashboard.js';
import { renderSentencesView, handleSentenceShortcut } from './views/sentences.js';
import { renderVocabularyView, handleVocabShortcut, cleanupVocabView } from './views/vocabulary.js';
import { renderClozeView } from './views/cloze.js';
import { renderExpressionsView } from './views/expressions.js';
import { renderMediaLabView } from './views/mediaLab.js';
import { renderSprintView } from './views/sprint.js';
import { renderStudioView } from './views/studio.js';
import { renderTeacherView, setTeacherBand, cleanupTeacherView } from './views/teacher.js';

const VIEW_META = {
  dashboard: { title: 'Ana Panel', sub: 'Günlük hedeflerin, serin ve akıllı tekrar kuyruğun' },
  sentences: { title: 'Cümle Çeviri Stüdyosu', sub: 'Türkçe → İngilizce çeviri, C1 dönüştürme, cümle kurma ve 3D SRS kartlar' },
  vocabulary: { title: 'B1–C1 Kelime Laboratuvarı', sub: 'Oxford 3000/5000 & AWL söz varlığı, aktif hatırlama ve hız eşleştirme' },
  cloze: { title: 'Bağlam & Türkçe Tuzak Avı', sub: 'Clozemaster tarzı boşluk doldurma ve Türkçe kaynaklı hata avı' },
  expressions: { title: 'Deyim, Phrasal Verb & Collocation', sub: 'British Council & BBC Learning English doğal B1–C1 kalıpları' },
  media: { title: 'Etkileşimli Okuma', sub: 'Readlang tarzı tıklanabilir sözlüklü B1–C1 makaleler ve anlama testleri' },
  sprint: { title: 'Karma Sprint (10 Soru)', sub: 'Interleaving — Cloze, Kelime, Deyim ve Tuzak Avı karışık hızlı tekrar' },
  studio: { title: 'Hata Defteri, Kartlar & Rozetler', sub: 'Otomatik hata analizi, kendi destelerin, rozetler ve tam yedekleme' },
  teacher: { title: 'Öğretmen Alanı (3–8. Sınıf)', sub: 'İlkokul & ortaokul (A1 → B1) birebir canlı ders stüdyosu' },
};

const state = loadState();
let currentView = 'dashboard';

const viewContainer = document.getElementById('viewContainer');
const topbarTitle = document.getElementById('topbarTitle');
const topbarSubtitle = document.getElementById('topbarSubtitle');
const sidebarStats = document.getElementById('sidebarStats');
const toastStack = document.getElementById('toastStack');
const sidebar = document.getElementById('sidebar');
const sidebarBackdrop = document.getElementById('sidebarBackdrop');
const modalOverlay = document.getElementById('modalOverlay');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');

function getAllSentences() {
  return [...state.customSentences, ...SENTENCES_DATA];
}

function getAllVocab() {
  return [...state.customVocab, ...VOCABULARY_DATA];
}

function notify(message, variant = '') {
  while (toastStack.children.length >= 2) {
    toastStack.firstElementChild?.remove();
  }
  const el = document.createElement('div');
  el.className = `toast ${variant}`;
  el.textContent = message;
  toastStack.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

function applyThemeAndControls() {
  document.documentElement.dataset.theme = state.settings.theme;
  document.getElementById('themeToggleBtn').textContent = state.settings.theme === 'dark' ? '☀️' : '◐';
  document.getElementById('soundToggleBtn').textContent = state.settings.sound ? '🔊' : '🔇';

  document.querySelectorAll('#globalLevelFilter .seg-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.level === state.settings.levelFilter);
  });
}

function refreshChrome() {
  const rank = getRankInfo(state.xp);
  const todayXp = getTodayXp(state);
  sidebarStats.innerHTML = `
    <div class="mini-stat-row">
      <span class="rank-pill">${rank.current.badge} ${rank.current.name}</span>
      <span class="streak-chip">🔥 ${state.streak}</span>
    </div>
    <div class="xp-bar-track">
      <div class="xp-bar-fill" style="width:${rank.progressPct}%"></div>
    </div>
    <div class="xp-meta">
      <span>${state.xp} XP</span>
      <span>Bugün: ${todayXp}/${state.dailyGoal}</span>
    </div>
  `;

  const dueSent = getAllSentences().filter((s) => isCardDue(state.srs[s.id])).length;
  const dueVoc = getAllVocab().filter((v) => isCardDue(state.srs[v.id])).length;
  const errCount = (state.errorNotebook || []).length;
  document.getElementById('badge-sentences').textContent = dueSent ? String(dueSent) : '';
  document.getElementById('badge-vocabulary').textContent = dueVoc ? String(dueVoc) : '';
  const errBadge = document.getElementById('badge-errors');
  if (errBadge) errBadge.textContent = errCount ? String(errCount) : '';

  document.querySelectorAll('#navList .nav-item').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.view === currentView);
  });
}

function grantXp(amount, opts = {}) {
  const { newlyUnlockedBadges, newlyCompletedQuests } = awardXp(state, amount, opts);
  notify(`+${amount} XP`, 'xp');
  newlyCompletedQuests.forEach(() => {
    notify('🎯 Günlük Görev Tamamlandı! +40 XP Bonus', 'badge');
  });
  newlyUnlockedBadges.forEach((b) => {
    notify(`🏆 Yeni Rozet: ${b.icon} ${b.title}!`, 'badge');
  });
  refreshChrome();
}

function rateSrsCard(cardId, quality) {
  recordSrsReview(state, cardId, quality);
  refreshChrome();
}

function logMistake(payload) {
  logErrorEntry(state, payload);
  refreshChrome();
}

function openTeacher(bandId = null, unitId = null) {
  if (bandId) setTeacherBand(bandId, unitId);
  navigate('teacher', { rebuild: true });
}

function buildContext() {
  return {
    state,
    allSentences: getAllSentences(),
    allVocab: getAllVocab(),
    navigate,
    openTeacher,
    grantXp,
    rateSrsCard,
    logMistake,
    notify,
    refreshChrome,
  };
}

function closeMobileSidebar() {
  sidebar.classList.remove('open');
  sidebarBackdrop.classList.remove('open');
}

function navigate(viewName, { rebuild = true } = {}) {
  if (currentView === 'vocabulary' && viewName !== 'vocabulary') {
    cleanupVocabView();
  }
  if (currentView === 'teacher' && viewName !== 'teacher') {
    cleanupTeacherView();
  }
  currentView = VIEW_META[viewName] ? viewName : 'dashboard';
  closeMobileSidebar();

  const meta = VIEW_META[currentView];
  topbarTitle.textContent = meta.title;
  topbarSubtitle.textContent = meta.sub;
  const globalFilterEl = document.getElementById('globalLevelFilter');
  if (globalFilterEl) {
    globalFilterEl.style.display = currentView === 'teacher' ? 'none' : '';
  }
  refreshChrome();

  const ctx = buildContext();
  if (currentView === 'dashboard') renderDashboard(viewContainer, ctx);
  else if (currentView === 'sentences') renderSentencesView(viewContainer, ctx, { rebuildDeck: rebuild });
  else if (currentView === 'vocabulary') renderVocabularyView(viewContainer, ctx, { rebuildDeck: rebuild });
  else if (currentView === 'cloze') renderClozeView(viewContainer, ctx, { rebuild });
  else if (currentView === 'expressions') renderExpressionsView(viewContainer, ctx, { rebuild });
  else if (currentView === 'media') renderMediaLabView(viewContainer, ctx);
  else if (currentView === 'sprint') renderSprintView(viewContainer, ctx, { fresh: rebuild });
  else if (currentView === 'studio') renderStudioView(viewContainer, ctx);
  else if (currentView === 'teacher') renderTeacherView(viewContainer, ctx, { rebuild });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openMethodologyModal() {
  modalTitle.textContent = '⌨️ Kısayollar, İlham Alınan Platformlar & Müfredat Kaynakları';
  modalBody.innerHTML = `
    <div style="display:flex;flex-direction:column;gap:16px;">
      <div>
        <h4 style="margin:0 0 8px;">Klavye Kısayolları</h4>
        <div class="flex-row" style="gap:10px;">
          <span class="tag-chip"><span class="kbd">Space</span> 3D Kartı Çevir</span>
          <span class="tag-chip"><span class="kbd">1</span>–<span class="kbd">4</span> SM-2 Zorluk Puanla</span>
          <span class="tag-chip"><span class="kbd">Enter</span> Çeviriyi Kontrol Et</span>
          <span class="tag-chip"><span class="kbd">Esc</span> Pencereyi Kapat</span>
        </div>
      </div>

      <div>
        <h4 style="margin:0 0 8px;">Araştırılan & İlham Alınan Platform Mekanikleri</h4>
        <ul style="margin:0;padding-left:18px;font-size:0.88rem;line-height:1.65;color:var(--ink-secondary);">
          <li><strong>Anki:</strong> SM-2 aralıklı tekrar (SRS) algoritması ve kendi kartını ekleme stüdyosu.</li>
          <li><strong>Lingvist & Clozemaster:</strong> Bağlam içinde boşluk doldurma (Cloze) ve anlık kelime odaklı geri bildirim.</li>
          <li><strong>Quizlet:</strong> Zamana karşı refleks geliştiren Hız Eşleştirme (Match Arena) oyunu.</li>
          <li><strong>Readlang:</strong> Gerçek makaleler okurken bilinmeyen kelimeye tıklayıp tek tıkla SRS destesine kaydetme.</li>
          <li><strong>Busuu & Test-English:</strong> B1 → C1 CEFR yapısal gramer merdiveni ve okuduğunu anlama testleri.</li>
        </ul>
      </div>

      <div>
        <h4 style="margin:0 0 8px;">Kullanılan Akademik & Eğitim Kaynak Çerçeveleri</h4>
        <ul style="margin:0;padding-left:18px;font-size:0.88rem;line-height:1.65;color:var(--ink-secondary);">
          <li><strong>Oxford 3000 (B1) & Oxford 5000 (B2–C1):</strong> Yüksek frekanslı orta-ileri seviye kelimeler ve doğal collocation'lar.</li>
          <li><strong>Academic Word List (AWL):</strong> Akademik ve profesyonel İngilizcede en çok geçen fiil/sıfatlar (<em>allocate, empirical, mitigate, substantiate...</em>).</li>
          <li><strong>Cambridge CEFR B1–C1 & Error Corpus:</strong> Mixed conditionals, devrik yapılar (inversion), cleft cümleler ve Türk öğrencilere özgü L1 hataları (<em>discuss about, control/check, actually/currently</em>).</li>
          <li><strong>British Council & BBC Learning English:</strong> Gerçek konuşma ve iş İngilizcesi deyimleri ve phrasal verb kalıpları.</li>
        </ul>
      </div>
    </div>
  `;
  modalOverlay.classList.remove('hidden');
}

// Event Listeners
document.querySelectorAll('#navList .nav-item').forEach((btn) => {
  btn.addEventListener('click', () => navigate(btn.dataset.view));
});

document.querySelectorAll('#globalLevelFilter .seg-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.settings.levelFilter = btn.dataset.level;
    saveState(state);
    applyThemeAndControls();
    playSfx('click', state.settings.sound);
    navigate(currentView, { rebuild: true });
  });
});

document.getElementById('soundToggleBtn').addEventListener('click', () => {
  state.settings.sound = !state.settings.sound;
  saveState(state);
  applyThemeAndControls();
});

document.getElementById('themeToggleBtn').addEventListener('click', () => {
  state.settings.theme = state.settings.theme === 'dark' ? 'light' : 'dark';
  saveState(state);
  applyThemeAndControls();
});

document.getElementById('openSidebarBtn').addEventListener('click', () => {
  sidebar.classList.add('open');
  sidebarBackdrop.classList.add('open');
});
document.getElementById('closeSidebarBtn').addEventListener('click', closeMobileSidebar);
sidebarBackdrop.addEventListener('click', closeMobileSidebar);

function openGlobalSearchModal() {
  modalTitle.textContent = '🔍 Hızlı Arama — Kelime, Cümle, Kalıp & Öğretmen Üniteleri';
  modalBody.innerHTML = `
    <input type="search" class="text-input full-width" id="globalSearchInput" placeholder="İngilizce/Türkçe kelime, gramer veya sınıf ünitesi ara (ör. mitigate, inversion, LGS, pharmacy)..." autocomplete="off" />
    <div class="search-result-list mt-12" id="globalSearchResults">
      <div class="small muted">En az 2 karakter yazarak 527 B1–C1 içerik, 54 MEB Öğretmen ünitesi ve 432 MEB kelimesi içinde anında ara.</div>
    </div>
  `;
  modalOverlay.classList.remove('hidden');

  const input = document.getElementById('globalSearchInput');
  const resultsEl = document.getElementById('globalSearchResults');
  setTimeout(() => input?.focus(), 20);

  const renderResults = (raw) => {
    const q = raw.trim().toLowerCase();
    if (q.length < 2) {
      resultsEl.innerHTML = `<div class="small muted">Örnek aramalar: <code>mitigate</code>, <code>inversion</code>, <code>friendship</code>, <code>planets</code>, <code>democracy</code>, <code>pharmacy</code></div>`;
      return;
    }

    const hits = [];
    for (const w of getAllVocab()) {
      if (w.word.toLowerCase().includes(q) || w.tr.toLowerCase().includes(q)) {
        hits.push({ kind: 'Kelime (B1–C1)', level: w.level, title: `${w.word} — ${w.tr}`, sub: w.exampleEn, action: () => navigate('vocabulary') });
      }
      if (hits.length >= 5) break;
    }
    for (const s of getAllSentences()) {
      if (s.en.toLowerCase().includes(q) || s.tr.toLowerCase().includes(q) || s.grammarTag.toLowerCase().includes(q)) {
        hits.push({ kind: 'Cümle', level: s.level, title: s.en, sub: `🇹🇷 ${s.tr} · (${s.grammarTag})`, action: () => navigate('sentences') });
      }
      if (hits.length >= 9) break;
    }
    for (const e of EXPRESSIONS_DATA) {
      if (e.en.toLowerCase().includes(q) || e.tr.toLowerCase().includes(q)) {
        hits.push({ kind: 'Kalıp', level: e.level, title: `${e.en} — ${e.tr}`, sub: e.exampleEn, action: () => navigate('expressions') });
      }
      if (hits.length >= 12) break;
    }
    for (const b of TEACHER_BANDS) {
      for (const u of b.units) {
        if (
          u.title.toLowerCase().includes(q) ||
          u.trTitle.toLowerCase().includes(q) ||
          (u.mebTag && u.mebTag.toLowerCase().includes(q)) ||
          b.shortLabel.toLowerCase().includes(q)
        ) {
          hits.push({
            kind: `MEB · ${b.shortLabel}`,
            level: b.cefr,
            title: `${u.emoji} Ünite ${u.number}: ${u.title} (${u.trTitle})`,
            sub: u.grammarBoard.title,
            action: () => openTeacher(b.id, u.id),
          });
        }
      }
      for (const fc of b.flashcards) {
        if (fc.en.toLowerCase().includes(q) || fc.tr.toLowerCase().includes(q)) {
          hits.push({
            kind: `MEB Kelime · ${b.shortLabel}`,
            level: b.cefr,
            title: `${fc.emoji} ${fc.en} — ${fc.tr}`,
            sub: fc.example,
            action: () => openTeacher(b.id, fc.unitId),
          });
          if (hits.length >= 20) break;
        }
      }
      if (hits.length >= 20) break;
    }

    if (!hits.length) {
      resultsEl.innerHTML = `<div class="small muted">“${esc(raw)}” için eşleşen kayıt bulunamadı.</div>`;
      return;
    }

    resultsEl.innerHTML = hits
      .slice(0, 16)
      .map(
        (h, i) => `
      <button type="button" class="search-result-item" data-sres="${i}">
        <div class="flex-between" style="margin-bottom:3px;">
          <span class="tag-chip accent">${esc(h.kind)}</span>
          ${h.level ? levelBadge(h.level) : ''}
        </div>
        <div style="font-weight:700;font-size:0.9rem;">${esc(h.title)}</div>
        <div class="small muted">${esc(h.sub)}</div>
      </button>
    `
      )
      .join('');

    resultsEl.querySelectorAll('[data-sres]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const hit = hits[Number(btn.dataset.sres)];
        modalOverlay.classList.add('hidden');
        hit?.action();
      });
    });
  };

  input?.addEventListener('input', (e) => renderResults(e.target.value));
}

document.getElementById('openSearchBtn')?.addEventListener('click', openGlobalSearchModal);
document.getElementById('openShortcutsBtn').addEventListener('click', openMethodologyModal);
document.getElementById('closeModalBtn').addEventListener('click', () => modalOverlay.classList.add('hidden'));
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) modalOverlay.classList.add('hidden');
});

// Global Keyboard Shortcuts
document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openGlobalSearchModal();
    return;
  }
  if (e.key === 'Escape' && !modalOverlay.classList.contains('hidden')) {
    modalOverlay.classList.add('hidden');
    return;
  }
  const tag = document.activeElement?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

  const ctx = buildContext();
  if (currentView === 'sentences') handleSentenceShortcut(e, viewContainer, ctx);
  else if (currentView === 'vocabulary') handleVocabShortcut(e, viewContainer, ctx);
});

// Boot App
applyThemeAndControls();
navigate('dashboard');

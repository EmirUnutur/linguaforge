/**
 * LinguaForge — Main Application Controller
 */
import { SENTENCES_DATA } from './data/sentences.js';
import { VOCABULARY_DATA } from './data/vocabulary.js';
import { loadState, saveState, awardXp, recordSrsReview, getRankInfo, getTodayXp } from './engine/storage.js';
import { isCardDue } from './engine/srs.js';
import { playSfx } from './engine/audio.js';
import { renderDashboard } from './views/dashboard.js';
import { renderSentencesView, handleSentenceShortcut } from './views/sentences.js';
import { renderVocabularyView, handleVocabShortcut, cleanupVocabView } from './views/vocabulary.js';
import { renderClozeView } from './views/cloze.js';
import { renderExpressionsView } from './views/expressions.js';
import { renderMediaLabView } from './views/mediaLab.js';
import { renderStudioView } from './views/studio.js';
import { renderTeacherView, setTeacherBand, cleanupTeacherView } from './views/teacher.js';

const VIEW_META = {
  dashboard: { title: 'Ana Panel', sub: 'Günlük hedeflerin, serin ve akıllı tekrar kuyruğun' },
  sentences: { title: 'Cümle Çeviri Stüdyosu', sub: 'Türkçe → İngilizce aktif çeviri, akıllı fark analizi ve 3D SRS kartlar' },
  vocabulary: { title: 'B1–C1 Kelime Laboratuvarı', sub: 'Oxford 3000/5000 & AWL söz varlığı, aktif hatırlama ve hız eşleştirme' },
  cloze: { title: 'Bağlam & Türkçe Tuzak Avı', sub: 'Clozemaster tarzı boşluk doldurma ve Türkçe kaynaklı hata avı' },
  expressions: { title: 'Deyim, Phrasal Verb & Collocation', sub: 'British Council & BBC Learning English doğal B1–C1 kalıpları' },
  media: { title: 'Etkileşimli Okuma', sub: 'Readlang tarzı tıklanabilir sözlüklü B1–C1 makaleler ve anlama testleri' },
  studio: { title: 'Kartlarım & Rozetler', sub: 'Kendi B1–C1 desteni oluştur, başarımlarını ve yedeklerini yönet' },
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
  document.getElementById('badge-sentences').textContent = dueSent ? String(dueSent) : '';
  document.getElementById('badge-vocabulary').textContent = dueVoc ? String(dueVoc) : '';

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

function openTeacher(bandId = null) {
  if (bandId) setTeacherBand(bandId);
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

document.getElementById('openShortcutsBtn').addEventListener('click', openMethodologyModal);
document.getElementById('closeModalBtn').addEventListener('click', () => modalOverlay.classList.add('hidden'));
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) modalOverlay.classList.add('hidden');
});

// Global Keyboard Shortcuts
document.addEventListener('keydown', (e) => {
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

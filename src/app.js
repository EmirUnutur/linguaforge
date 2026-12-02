/**
 * LinguaForge — Main Application Controller (iPadOS Navigation Rail Shell)
 * Clean Dual-World Architecture:
 *   - World 1: 'personal'  (B1 → C1 Kişisel Çalışma Stüdyosu)
 *   - World 2: 'classroom' (3–8. Sınıf A1 → B1 Etkileşimli Ders Stüdyosu)
 * Note: Seslendirme (TTS) içermez.
 */
import { SENTENCES_DATA } from './data/sentences.js';
import { VOCABULARY_DATA } from './data/vocabulary.js';
import { EXPRESSIONS_DATA } from './data/expressions.js';
import { TEACHER_BANDS } from './data/teacherCurriculum.js';
import { GRAMMAR_TOPICS } from './data/grammarData.js';
import { loadState, saveState, awardXp, recordSrsReview, logErrorEntry, getTodayXp } from './engine/storage.js';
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
import { renderGrammarView, openGrammarTopicById } from './views/grammar.js';
import {
  renderTeacherView,
  setTeacherBand,
  setTeacherTab,
  getTeacherNavState,
  cleanupTeacherView,
} from './views/teacher.js';

const VIEW_META = {
  dashboard: { title: 'Ana Panel', icon: '◈', label: 'Panel' },
  grammar: { title: 'Dilbilgisi Stüdyosu', icon: '📐', label: 'Gramer' },
  sentences: { title: 'Cümle Çeviri', icon: '⇄', label: 'Çeviri' },
  vocabulary: { title: 'Kelime Kartları', icon: '❖', label: 'Kelime' },
  cloze: { title: 'Bağlam & Tuzak', icon: '◫', label: 'Bağlam' },
  expressions: { title: 'Deyim & Kalıplar', icon: '✦', label: 'Deyim' },
  media: { title: 'Okuma Atölyesi', icon: '◎', label: 'Okuma' },
  sprint: { title: 'Karma Sprint', icon: '⚡', label: 'Sprint' },
  studio: { title: 'Defter & Kartlar', icon: '📓', label: 'Defter' },
  teacher: { title: '3–8. Sınıf Dersleri', icon: '🏫', label: 'Ders' },
};

const PERSONAL_RAIL_ITEMS = [
  { id: 'dashboard', icon: '◈', label: 'Panel', mobilePrimary: true },
  { id: 'grammar', icon: '📐', label: 'Gramer', mobilePrimary: true },
  { id: 'sentences', icon: '⇄', label: 'Çeviri', badgeKey: 'sentences', mobilePrimary: true },
  { id: 'vocabulary', icon: '❖', label: 'Kelime', badgeKey: 'vocabulary', mobilePrimary: true },
  { id: 'cloze', icon: '◫', label: 'Bağlam', mobilePrimary: false },
  { id: 'expressions', icon: '✦', label: 'Deyim', mobilePrimary: false },
  { id: 'media', icon: '◎', label: 'Okuma', mobilePrimary: false },
  { id: 'sprint', icon: '⚡', label: 'Sprint', mobilePrimary: false },
  { id: 'studio', icon: '📓', label: 'Defter', badgeKey: 'errors', mobilePrimary: false },
];

const CLASSROOM_RAIL_ITEMS = [
  { id: 'plan', icon: '📖', label: 'Konu' },
  { id: 'grammar', icon: '📐', label: 'Gramer' },
  { id: 'vocab', icon: '📚', label: 'Kelime', showRetryBadge: true },
  { id: 'practice', icon: '🎲', label: 'Oyunlar' },
  { id: 'speaking', icon: '💬', label: 'Konuşma' },
  { id: 'board', icon: '🖍️', label: 'Tahta' },
];

const state = loadState();
let currentView = 'dashboard';

const appShell = document.getElementById('appShell');
const viewContainer = document.getElementById('viewContainer');
const railItemsEl = document.getElementById('railItems');
const railWorldSwitchBtn = document.getElementById('railWorldSwitchBtn');
const railWorldIcon = document.getElementById('railWorldIcon');
const railWorldLabel = document.getElementById('railWorldLabel');
const topbarContextEl = document.getElementById('topbarContext');
const topbarClassroomActionsEl = document.getElementById('topbarClassroomActions');
const topbarPersonalActionsEl = document.getElementById('topbarPersonalActions');
const topbarXpChip = document.getElementById('topbarXpChip');
const toastStack = document.getElementById('toastStack');
const modalOverlay = document.getElementById('modalOverlay');
const modalCard = document.getElementById('modalCard');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const drawerEl = document.getElementById('classroomDrawer');
const drawerBackdropEl = document.getElementById('drawerBackdrop');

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
  setTimeout(() => el.remove(), 2500);
}

function openModal(title, html, { wide = false } = {}) {
  modalTitle.textContent = title;
  modalBody.innerHTML = html;
  modalCard.classList.toggle('modal-wide', !!wide);
  modalOverlay.classList.remove('hidden');
  return modalBody;
}

function closeModal() {
  modalOverlay.classList.add('hidden');
  modalCard.classList.remove('modal-wide');
}

function closeDrawer() {
  drawerEl.classList.add('hidden');
  drawerBackdropEl.classList.add('hidden');
}

function applyThemeAndControls() {
  document.documentElement.dataset.theme = state.settings.theme;
  document.getElementById('themeToggleBtn').textContent = state.settings.theme === 'dark' ? '☀️' : '◐';
  document.getElementById('soundToggleBtn').textContent = state.settings.sound ? '🔊' : '🔇';

  document.querySelectorAll('#globalLevelFilter .seg-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.level === state.settings.levelFilter);
  });
}

function renderRail() {
  const isClassroom = currentView === 'teacher';
  appShell.dataset.world = isClassroom ? 'classroom' : 'personal';

  if (isClassroom) {
    const tNav = getTeacherNavState();
    railItemsEl.innerHTML = CLASSROOM_RAIL_ITEMS.map((item) => {
      const badge = item.showRetryBadge && tNav.retryCount ? `<span class="rail-badge">${tNav.retryCount}</span>` : '';
      const active = tNav.activeTab === item.id;
      return `
        <button type="button" class="rail-item ${active ? 'active' : ''}" data-rail-ttab="${item.id}" aria-current="${active ? 'page' : 'false'}">
          <span class="rail-icon" aria-hidden="true">${item.icon}</span>
          <span class="rail-label">${item.label}</span>
          ${badge}
        </button>
      `;
    }).join('');

    railWorldIcon.textContent = '🎓';
    railWorldLabel.textContent = 'B1–C1';
    railWorldSwitchBtn.title = 'Kişisel B1–C1 Çalışma Alanına Geç';

    railItemsEl.querySelectorAll('[data-rail-ttab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setTeacherTab(btn.dataset.railTtab);
        playSfx('click', state.settings.sound);
        renderTeacherView(viewContainer, buildContext(), { rebuild: false });
        renderRail();
      });
    });
  } else {
    const badges = {
      sentences: getAllSentences().filter((s) => isCardDue(state.srs[s.id])).length,
      vocabulary: getAllVocab().filter((v) => isCardDue(state.srs[v.id])).length,
      errors: (state.errorNotebook || []).length,
    };

    railItemsEl.innerHTML =
      PERSONAL_RAIL_ITEMS.map((item) => {
        const count = item.badgeKey ? badges[item.badgeKey] : 0;
        const active = currentView === item.id;
        return `
          <button
            type="button"
            class="rail-item ${active ? 'active' : ''} ${item.mobilePrimary ? 'mobile-primary' : 'mobile-secondary'}"
            data-rail-view="${item.id}"
            aria-current="${active ? 'page' : 'false'}"
          >
            <span class="rail-icon" aria-hidden="true">${item.icon}</span>
            <span class="rail-label">${item.label}</span>
            ${count ? `<span class="rail-badge">${count}</span>` : ''}
          </button>
        `;
      }).join('') +
      `<button type="button" class="rail-item mobile-more-trigger" id="openMobileMoreBtn" aria-label="Diğer bölümler">
        <span class="rail-icon" aria-hidden="true">⋯</span>
        <span class="rail-label">Tümü</span>
      </button>`;

    railWorldIcon.textContent = '🏫';
    railWorldLabel.textContent = '3–8. Sınıf';
    railWorldSwitchBtn.title = '3–8. Sınıf Ders Stüdyosuna Geç';

    railItemsEl.querySelectorAll('[data-rail-view]').forEach((btn) => {
      btn.addEventListener('click', () => navigate(btn.dataset.railView));
    });

    railItemsEl.querySelector('#openMobileMoreBtn')?.addEventListener('click', openMobileMoreMenu);
  }
}

function openMobileMoreMenu() {
  const errCount = (state.errorNotebook || []).length;
  const body = openModal(
    'Bölümler & Alan Geçişi',
    `
      <div class="more-menu-grid">
        <button type="button" class="more-menu-card highlight" data-mm-world="classroom">
          <span class="more-menu-icon">🏫</span>
          <div>
            <strong>3–8. Sınıf Dersleri</strong>
            <div class="small muted">A1 → B1 · 6 Sınıf · 54 Ünite</div>
          </div>
        </button>
        ${PERSONAL_RAIL_ITEMS.filter((i) => !i.mobilePrimary)
          .map(
            (item) => `
          <button type="button" class="more-menu-card ${currentView === item.id ? 'active' : ''}" data-mm-view="${item.id}">
            <span class="more-menu-icon">${item.icon}</span>
            <div>
              <strong>${VIEW_META[item.id].title}${item.badgeKey === 'errors' && errCount ? ` (${errCount})` : ''}</strong>
              <div class="small muted">B1 → C1 Çalışma</div>
            </div>
          </button>
        `
          )
          .join('')}
        <button type="button" class="more-menu-card" id="mmShortcutsBtn">
          <span class="more-menu-icon">⌨</span>
          <div>
            <strong>Klavye Kısayolları</strong>
            <div class="small muted">Hızlı çalışma tuşları</div>
          </div>
        </button>
      </div>
    `
  );

  body.querySelector('[data-mm-world="classroom"]')?.addEventListener('click', () => {
    closeModal();
    openTeacher();
  });
  body.querySelectorAll('[data-mm-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeModal();
      navigate(btn.dataset.mmView);
    });
  });
  body.querySelector('#mmShortcutsBtn')?.addEventListener('click', () => {
    openShortcutsModal();
  });
}

function refreshChrome() {
  const todayXp = getTodayXp(state);
  if (topbarXpChip) {
    topbarXpChip.textContent = `🔥 ${state.streak} · ${todayXp}/${state.dailyGoal} XP`;
  }
  renderRail();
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

function openTeacher(bandId = null, unitId = null, tabId = null) {
  if (bandId) setTeacherBand(bandId, unitId);
  if (tabId) setTeacherTab(tabId);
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
    topbarContextEl,
    topbarClassroomActionsEl,
    drawerEl,
    drawerBackdropEl,
    openModal,
    closeModal,
    closeDrawer,
  };
}

function navigate(viewName, { rebuild = true } = {}) {
  if (currentView === 'vocabulary' && viewName !== 'vocabulary') {
    cleanupVocabView();
  }
  if (currentView === 'teacher' && viewName !== 'teacher') {
    cleanupTeacherView();
    closeDrawer();
  }
  currentView = VIEW_META[viewName] ? viewName : 'dashboard';
  const isClassroom = currentView === 'teacher';

  topbarPersonalActionsEl.style.display = isClassroom ? 'none' : 'flex';
  topbarClassroomActionsEl.style.display = isClassroom ? 'flex' : 'none';

  if (!isClassroom) {
    const meta = VIEW_META[currentView];
    topbarContextEl.innerHTML = `
      <div class="topbar-personal-heading">
        <h1 class="topbar-title">${esc(meta.title)}</h1>
        <button type="button" class="world-inline-pill" id="topbarJumpClassroomBtn">🏫 3–8. Sınıf →</button>
      </div>
    `;
    topbarContextEl.querySelector('#topbarJumpClassroomBtn')?.addEventListener('click', () => openTeacher());
  }

  const ctx = buildContext();
  if (currentView === 'dashboard') renderDashboard(viewContainer, ctx);
  else if (currentView === 'grammar') renderGrammarView(viewContainer, ctx);
  else if (currentView === 'sentences') renderSentencesView(viewContainer, ctx, { rebuildDeck: rebuild });
  else if (currentView === 'vocabulary') renderVocabularyView(viewContainer, ctx, { rebuildDeck: rebuild });
  else if (currentView === 'cloze') renderClozeView(viewContainer, ctx, { rebuild });
  else if (currentView === 'expressions') renderExpressionsView(viewContainer, ctx, { rebuild });
  else if (currentView === 'media') renderMediaLabView(viewContainer, ctx);
  else if (currentView === 'sprint') renderSprintView(viewContainer, ctx, { fresh: rebuild });
  else if (currentView === 'studio') renderStudioView(viewContainer, ctx);
  else if (currentView === 'teacher') renderTeacherView(viewContainer, ctx, { rebuild });

  refreshChrome();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openShortcutsModal() {
  openModal(
    '⌨️ Klavye Kısayolları',
    `
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div class="flex-row" style="gap:10px;">
          <span class="tag-chip"><span class="kbd">Cmd/Ctrl + K</span> Hızlı Arama</span>
          <span class="tag-chip"><span class="kbd">Space</span> 3D Kartı Çevir</span>
          <span class="tag-chip"><span class="kbd">1</span>–<span class="kbd">4</span> Zorluk Puanla</span>
          <span class="tag-chip"><span class="kbd">Enter</span> Çeviriyi Kontrol Et</span>
          <span class="tag-chip"><span class="kbd">Esc</span> Pencereyi Kapat</span>
        </div>
        <p class="small muted" style="margin:0;">
          Sol gezinme rayından (dikey tablet/telefonda alt çubuktan) tüm bölümler arasında tek dokunuşla geçiş yapabilir; üst şeritten sınıf ve ünite değiştirebilirsiniz.
        </p>
      </div>
    `
  );
}

function openGlobalSearchModal() {
  const body = openModal(
    '🔍 Hızlı Arama — Sınıf, Ünite, Dilbilgisi & Kelime',
    `
      <input type="search" class="text-input full-width" id="globalSearchInput" placeholder="Sınıf, ünite, dilbilgisi veya kelime ara (ör. present perfect, 5. sınıf, ruler, mitigate)..." autocomplete="off" />
      <div class="search-result-list mt-12" id="globalSearchResults">
        <div class="small muted">54 ünite, 864 sınıf kelimesi, 18 dilbilgisi konusu ve 527 B1–C1 kartı içinde anında ara.</div>
      </div>
    `
  );

  const input = body.querySelector('#globalSearchInput');
  const resultsEl = body.querySelector('#globalSearchResults');
  setTimeout(() => input?.focus(), 20);

  const renderResults = (raw) => {
    const q = raw.trim().toLowerCase();
    if (q.length < 2) {
      resultsEl.innerHTML = `<div class="small muted">Örnekler: <code>present perfect</code>, <code>must</code>, <code>ruler</code>, <code>planets</code>, <code>mitigate</code></div>`;
      return;
    }

    const hits = [];
    for (const gt of GRAMMAR_TOPICS) {
      if (gt.title.toLowerCase().includes(q) || gt.trTitle.toLowerCase().includes(q) || gt.summary.toLowerCase().includes(q)) {
        hits.push({
          kind: `📐 Dilbilgisi · ${gt.level}`,
          level: gt.level === 'A1' ? 'B1' : gt.level === 'A2' ? 'B2' : 'C1',
          title: `${gt.emoji} ${gt.title}`,
          sub: gt.trTitle,
          action: () => {
            openGrammarTopicById(gt.id);
            navigate('grammar');
          },
        });
      }
      if (hits.length >= 4) break;
    }
    for (const b of TEACHER_BANDS) {
      for (const u of b.units) {
        if (
          u.title.toLowerCase().includes(q) ||
          u.trTitle.toLowerCase().includes(q) ||
          b.shortLabel.toLowerCase().includes(q)
        ) {
          hits.push({
            kind: `${b.shortLabel} · Ünite ${u.number}`,
            level: b.cefr,
            title: `${u.emoji} ${u.title} (${u.trTitle})`,
            sub: u.grammarBoard.title.replace(/^Tahta Özeti:\s*/i, ''),
            action: () => openTeacher(b.id, u.id, 'plan'),
          });
        }
      }
      for (const fc of b.flashcards) {
        if (fc.en.toLowerCase().includes(q) || fc.tr.toLowerCase().includes(q)) {
          hits.push({
            kind: `${b.shortLabel} Kelime`,
            level: b.cefr,
            title: `${fc.emoji} ${fc.en} — ${fc.tr}`,
            sub: fc.example,
            action: () => openTeacher(b.id, fc.unitId, 'vocab'),
          });
          if (hits.length >= 12) break;
        }
      }
      if (hits.length >= 14) break;
    }

    for (const w of getAllVocab()) {
      if (w.word.toLowerCase().includes(q) || w.tr.toLowerCase().includes(q)) {
        hits.push({ kind: 'B1–C1 Kelime', level: w.level, title: `${w.word} — ${w.tr}`, sub: w.exampleEn, action: () => navigate('vocabulary') });
      }
      if (hits.length >= 18) break;
    }
    for (const s of getAllSentences()) {
      if (s.en.toLowerCase().includes(q) || s.tr.toLowerCase().includes(q) || s.grammarTag.toLowerCase().includes(q)) {
        hits.push({ kind: 'B1–C1 Cümle', level: s.level, title: s.en, sub: `🇹🇷 ${s.tr}`, action: () => navigate('sentences') });
      }
      if (hits.length >= 20) break;
    }
    for (const e of EXPRESSIONS_DATA) {
      if (e.en.toLowerCase().includes(q) || e.tr.toLowerCase().includes(q)) {
        hits.push({ kind: 'B1–C1 Kalıp', level: e.level, title: `${e.en} — ${e.tr}`, sub: e.exampleEn, action: () => navigate('expressions') });
      }
      if (hits.length >= 22) break;
    }

    if (!hits.length) {
      resultsEl.innerHTML = `<div class="small muted">“${esc(raw)}” için sonuç bulunamadı.</div>`;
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
        closeModal();
        hit?.action();
      });
    });
  };

  input?.addEventListener('input', (e) => renderResults(e.target.value));
}

// Shell Event Listeners
document.getElementById('brandHomeBtn')?.addEventListener('click', () => {
  if (currentView === 'teacher') {
    setTeacherTab('plan');
    renderTeacherView(viewContainer, buildContext(), { rebuild: false });
    renderRail();
  } else {
    navigate('dashboard');
  }
});

railWorldSwitchBtn?.addEventListener('click', () => {
  playSfx('click', state.settings.sound);
  if (currentView === 'teacher') navigate('dashboard');
  else openTeacher();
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

document.getElementById('soundToggleBtn')?.addEventListener('click', () => {
  state.settings.sound = !state.settings.sound;
  saveState(state);
  applyThemeAndControls();
});

document.getElementById('themeToggleBtn')?.addEventListener('click', () => {
  state.settings.theme = state.settings.theme === 'dark' ? 'light' : 'dark';
  saveState(state);
  applyThemeAndControls();
});

document.getElementById('openSearchBtn')?.addEventListener('click', openGlobalSearchModal);
document.getElementById('openShortcutsBtn')?.addEventListener('click', openShortcutsModal);
document.getElementById('closeModalBtn')?.addEventListener('click', closeModal);
modalOverlay?.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});
drawerBackdropEl?.addEventListener('click', closeDrawer);

// Global Keyboard Shortcuts
document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openGlobalSearchModal();
    return;
  }
  if (e.key === 'Escape') {
    if (!modalOverlay.classList.contains('hidden')) {
      closeModal();
      return;
    }
    if (!drawerEl.classList.contains('hidden')) {
      closeDrawer();
      return;
    }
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

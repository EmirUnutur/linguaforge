/**
 * Custom Deck Studio, Achievements / Badges, Daily Goal Settings & Backup Export/Import
 */
import { BADGES, createDefaultState, saveState } from '../engine/storage.js';
import { playSfx } from '../engine/audio.js';
import { esc, levelBadge } from '../engine/ui.js';

const sState = {
  formType: 'sentence', // 'sentence' | 'vocab'
};

export function renderStudioView(container, ctx) {
  const { state } = ctx;

  container.innerHTML = `
    <div class="grid-2 mb-16">
      <!-- Custom Card Creator -->
      <section class="panel">
        <div class="panel-header">
          <h3 class="panel-title">🛠️ Kendi Kartını Ekle (Anki Tarzı)</h3>
          <div class="segmented-control">
            <button type="button" class="seg-btn ${sState.formType === 'sentence' ? 'active' : ''}" data-ftype="sentence">Cümle</button>
            <button type="button" class="seg-btn ${sState.formType === 'vocab' ? 'active' : ''}" data-ftype="vocab">Kelime</button>
          </div>
        </div>

        ${
          sState.formType === 'sentence'
            ? `
          <form id="addSentenceForm" style="display:flex;flex-direction:column;gap:12px;">
            <div class="flex-row">
              <select class="select-input" name="level">
                <option value="B1">B1</option>
                <option value="B2" selected>B2</option>
                <option value="C1">C1</option>
              </select>
              <input class="text-input" style="flex:1 1 150px;" name="topic" placeholder="Konu (ör. İş, Akademik)" value="Kişisel Destem" required />
              <input class="text-input" style="flex:1 1 150px;" name="grammarTag" placeholder="Gramer (ör. Inversion)" value="Özel Cümle" />
            </div>
            <textarea class="textarea-input" style="min-height:68px;" name="tr" placeholder="Türkçe cümle (Kartın ön yüzü)..." required></textarea>
            <textarea class="textarea-input" style="min-height:68px;" name="en" placeholder="Doğal İngilizce çeviri (Kartın arka yüzü)..." required></textarea>
            <input class="text-input" name="grammarNote" placeholder="Kısa gramer veya nüans notu (opsiyonel)" />
            <button type="submit" class="btn btn-primary">＋ Cümle Kartını Desteme Ekle</button>
          </form>
        `
            : `
          <form id="addVocabForm" style="display:flex;flex-direction:column;gap:12px;">
            <div class="flex-row">
              <select class="select-input" name="level">
                <option value="B1">B1</option>
                <option value="B2" selected>B2</option>
                <option value="C1">C1</option>
              </select>
              <input class="text-input" style="flex:1;" name="word" placeholder="İngilizce kelime (ör. resilient)" required />
              <input class="text-input" style="width:90px;" name="pos" placeholder="adj." value="v." />
            </div>
            <input class="text-input" name="tr" placeholder="Türkçe anlamı..." required />
            <input class="text-input" name="exampleEn" placeholder="İngilizce örnek cümle..." required />
            <input class="text-input" name="exampleTr" placeholder="Örnek cümlenin Türkçesi (opsiyonel)" />
            <button type="submit" class="btn btn-primary">＋ Kelime Kartını Desteme Ekle</button>
          </form>
        `
        }
      </section>

      <!-- Settings & Backup -->
      <section class="panel">
        <div class="panel-header">
          <h3 class="panel-title">⚙️ Hedef & Veri Yönetimi</h3>
          <span class="tag-chip">Yerel Depolama (Offline Hazır)</span>
        </div>

        <div style="margin-bottom:18px;">
          <div class="small muted" style="font-weight:700;margin-bottom:8px;">Günlük XP Hedefin</div>
          <div class="flex-row">
            ${[80, 120, 200, 300]
              .map(
                (goal) => `
              <button type="button" class="pill-btn ${state.dailyGoal === goal ? 'btn-soft' : ''}" data-set-goal="${goal}">
                ${goal} XP / gün
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        <div style="margin-bottom:18px;">
          <div class="small muted" style="font-weight:700;margin-bottom:8px;">İlerleme & Özel Kart Yedeği</div>
          <div class="flex-row">
            <button type="button" class="btn btn-secondary btn-sm" id="exportJsonBtn">⬇ JSON Yedek İndir</button>
            <label class="btn btn-secondary btn-sm" style="cursor:pointer;">
              ⬆ Yedekten Geri Yükle
              <input type="file" id="importJsonInput" accept="application/json" style="display:none;" />
            </label>
          </div>
        </div>

        <div style="border-top:1px solid var(--border);padding-top:14px;">
          <div class="small muted" style="margin-bottom:8px;">Tüm XP, SRS tekrar geçmişi ve özel kartları sıfırlamak istersen:</div>
          <button type="button" class="btn btn-danger-soft btn-sm" id="resetProgressBtn">🗑 İlerlemeyi Sıfırla</button>
        </div>
      </section>
    </div>

    <!-- Custom Cards List -->
    <section class="panel mb-16">
      <div class="panel-header">
        <h3 class="panel-title">Özel Eklediğin Kartlar (${state.customSentences.length} Cümle · ${state.customVocab.length} Kelime)</h3>
        <span class="small muted">Eklediğin tüm kartlar Cümle Çeviri ve Kelime Kartları modüllerine otomatik dahil olur.</span>
      </div>

      ${
        state.customSentences.length + state.customVocab.length === 0
          ? `<div class="muted small">Henüz özel kart eklemedin. Yukarıdaki formdan veya "Etkileşimli Okuma" modülündeki vurgulu kelimelerden tek tıkla ekleyebilirsin.</div>`
          : `
        <div class="vocab-list-grid">
          ${state.customSentences
            .map(
              (c) => `
            <div class="vocab-row-card">
              <div class="flex-between">
                <div class="flex-row">${levelBadge(c.level)} <span class="tag-chip">Özel Cümle</span></div>
                <button type="button" class="btn btn-danger-soft btn-sm" data-del-sent="${esc(c.id)}">Sil</button>
              </div>
              <div style="font-weight:700;">🇹🇷 ${esc(c.tr)}</div>
              <div class="small muted">🇬🇧 ${esc(c.en)}</div>
            </div>
          `
            )
            .join('')}
          ${state.customVocab
            .map(
              (w) => `
            <div class="vocab-row-card">
              <div class="flex-between">
                <div class="flex-row">${levelBadge(w.level)} <strong>${esc(w.word)}</strong> <span class="tag-chip">${esc(w.pos)}</span></div>
                <button type="button" class="btn btn-danger-soft btn-sm" data-del-voc="${esc(w.id)}">Sil</button>
              </div>
              <div style="font-weight:700;color:var(--primary);">${esc(w.tr)}</div>
              <div class="small muted">${esc(w.exampleEn)}</div>
            </div>
          `
            )
            .join('')}
        </div>
      `
      }
    </section>

    <!-- Achievements & Badges -->
    <section class="panel">
      <div class="panel-header">
        <h3 class="panel-title">🏆 Başarımlar & Rozetler (${state.badgesUnlocked.length} / ${BADGES.length})</h3>
        <span class="small muted">Düzenli pratikle tüm rozetlerin kilidini aç</span>
      </div>
      <div class="badge-grid">
        ${BADGES.map((b) => {
          const unlocked = state.badgesUnlocked.includes(b.id);
          return `
            <div class="achievement-card ${unlocked ? 'unlocked' : ''}">
              <div class="achievement-icon">${b.icon}</div>
              <div>
                <div style="font-weight:700;font-size:0.9rem;">${esc(b.title)}</div>
                <div class="small muted">${esc(b.desc)}</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </section>
  `;

  bindStudioEvents(container, ctx);
}

function bindStudioEvents(container, ctx) {
  const { state, grantXp, notify, refreshChrome } = ctx;

  container.querySelectorAll('[data-ftype]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sState.formType = btn.dataset.ftype;
      renderStudioView(container, ctx);
    });
  });

  container.querySelector('#addSentenceForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const card = {
      id: `custom-sent-${Date.now()}`,
      level: fd.get('level'),
      topic: String(fd.get('topic') || 'Kişisel Destem').trim(),
      grammarTag: String(fd.get('grammarTag') || 'Özel Cümle').trim(),
      tr: String(fd.get('tr')).trim(),
      en: String(fd.get('en')).trim(),
      alternatives: [],
      grammarNote: String(fd.get('grammarNote') || 'Kendi eklediğin özel çeviri kartı.').trim(),
      keyVocab: [],
      source: 'Kişisel Destem',
    };
    state.customSentences.unshift(card);
    saveState(state);
    playSfx('success', state.settings.sound);
    grantXp(10);
    notify('✓ Özel cümle kartın eklendi!', 'xp');
    renderStudioView(container, ctx);
  });

  container.querySelector('#addVocabForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const word = {
      id: `custom-voc-${Date.now()}`,
      word: String(fd.get('word')).trim(),
      ipa: '',
      pos: String(fd.get('pos') || 'n.').trim(),
      level: fd.get('level'),
      category: 'Kişisel Destem',
      tr: String(fd.get('tr')).trim(),
      enDef: 'Personal study card',
      exampleEn: String(fd.get('exampleEn')).trim(),
      exampleTr: String(fd.get('exampleTr') || '').trim(),
      collocations: [],
      synonyms: [],
      source: 'Kişisel Destem',
    };
    state.customVocab.unshift(word);
    saveState(state);
    playSfx('success', state.settings.sound);
    grantXp(10);
    notify(`✓ “${word.word}” kelime destene eklendi!`, 'xp');
    renderStudioView(container, ctx);
  });

  container.querySelectorAll('[data-del-sent]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.customSentences = state.customSentences.filter((x) => x.id !== btn.dataset.delSent);
      saveState(state);
      refreshChrome();
      renderStudioView(container, ctx);
    });
  });

  container.querySelectorAll('[data-del-voc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.customVocab = state.customVocab.filter((x) => x.id !== btn.dataset.delVoc);
      saveState(state);
      refreshChrome();
      renderStudioView(container, ctx);
    });
  });

  container.querySelectorAll('[data-set-goal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.dailyGoal = Number(btn.dataset.setGoal);
      saveState(state);
      notify(`Günlük hedef ${state.dailyGoal} XP olarak güncellendi.`);
      refreshChrome();
      renderStudioView(container, ctx);
    });
  });

  container.querySelector('#exportJsonBtn')?.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `linguaforge-yedek-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('⬇ Yedek dosyası indirildi.');
  });

  container.querySelector('#importJsonInput')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(String(reader.result));
        if (typeof imported.xp !== 'number') throw new Error('Invalid');
        Object.assign(state, imported);
        saveState(state);
        refreshChrome();
        notify('✓ Yedek başarıyla geri yüklendi!', 'badge');
        renderStudioView(container, ctx);
      } catch {
        notify('❌ Geçersiz yedek dosyası.');
      }
    };
    reader.readAsText(file);
  });

  container.querySelector('#resetProgressBtn')?.addEventListener('click', () => {
    if (!window.confirm('Tüm XP, tekrar geçmişi ve özel kartlar sıfırlanacak. Emin misin?')) return;
    Object.assign(state, createDefaultState());
    saveState(state);
    refreshChrome();
    notify('İlerleme sıfırlandı.');
    renderStudioView(container, ctx);
  });
}

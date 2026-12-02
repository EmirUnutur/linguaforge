/**
 * Defter & Kartlar — Clean 4-Tab Studio (Hata Defteri · Kart Ekle · Rozetler · Ayarlar)
 * Eliminates the old giant vertical scroll wall via Impeccable progressive disclosure.
 */
import { BADGES, createDefaultState, saveState, resolveErrorEntry, updateErrorReflection } from '../engine/storage.js';
import { exportTeacherBackup, importTeacherBackup } from '../engine/teacherStorage.js';
import { playSfx } from '../engine/audio.js';
import { esc, levelBadge } from '../engine/ui.js';

const sState = {
  tab: 'errors', // 'errors' | 'cards' | 'badges' | 'settings'
  formType: 'sentence', // 'sentence' | 'vocab'
};

export function renderStudioView(container, ctx) {
  const { state } = ctx;
  const errors = state.errorNotebook || [];
  const customTotal = state.customSentences.length + state.customVocab.length;

  const subStrip = `
    <div class="lesson-substrip">
      <div class="flex-row" style="gap:6px;">
        <button type="button" class="pill-btn ${sState.tab === 'errors' ? 'btn-soft' : ''}" data-stab="errors">📓 Hata Defteri (${errors.length})</button>
        <button type="button" class="pill-btn ${sState.tab === 'cards' ? 'btn-soft' : ''}" data-stab="cards">＋ Kartlarım (${customTotal})</button>
        <button type="button" class="pill-btn ${sState.tab === 'badges' ? 'btn-soft' : ''}" data-stab="badges">🏆 Rozetler (${state.badgesUnlocked.length}/${BADGES.length})</button>
        <button type="button" class="pill-btn ${sState.tab === 'settings' ? 'btn-soft' : ''}" data-stab="settings">⚙️ Hedef & Yedek</button>
      </div>
    </div>
  `;

  let body = '';
  if (sState.tab === 'errors') {
    body = `
      <section class="panel">
        <div class="panel-header">
          <div>
            <h3 class="panel-title">📓 Hata Defterim (${errors.length})</h3>
            <span class="small muted">Çeviri, Kelime, Bağlam veya Sprint’te takıldığın noktalar burada otomatik birikir.</span>
          </div>
          ${errors.length ? `<span class="tag-chip accent">Aktif Kayıtlar</span>` : `<span class="tag-chip">✓ Tertemiz</span>`}
        </div>

        ${
          errors.length === 0
            ? `<div class="small muted" style="padding:18px 0;">Henüz açık hata kaydın yok. Çalıştıkça takıldığın noktalar buraya düşecek.</div>`
            : `
          <div class="vocab-list-grid">
            ${errors
              .slice(0, 20)
              .map(
                (err) => `
              <div class="vocab-row-card error-log-card">
                <div class="flex-between">
                  <div class="flex-row">
                    ${levelBadge(err.level)}
                    <span class="tag-chip accent">${esc(err.kind)}</span>
                    <span class="small muted">${esc(err.createdAt)}</span>
                  </div>
                  <button type="button" class="btn btn-soft btn-sm" data-resolve-err="${esc(err.id)}">✓ Çözdüm</button>
                </div>
                <div style="font-weight:700;font-size:0.9rem;">${esc(err.prompt)}</div>
                <div class="small" style="color:var(--danger);">❌ Cevabın: <span>${esc(err.userAttempt)}</span></div>
                <div class="small" style="color:var(--success);font-weight:700;">✅ Doğrusu: <span>${esc(err.correct)}</span></div>
                ${err.rule ? `<div class="small muted">${esc(err.rule)}</div>` : ''}
                <input
                  type="text"
                  class="text-input"
                  style="padding:7px 10px;font-size:0.82rem;min-height:38px;"
                  data-err-reflect="${esc(err.id)}"
                  placeholder="Kendi notun: Neden bu hatayı yaptım?"
                  value="${esc(err.reflection || '')}"
                />
              </div>
            `
              )
              .join('')}
          </div>
        `
        }
      </section>
    `;
  } else if (sState.tab === 'cards') {
    body = `
      <div class="grid-2">
        <section class="panel">
          <div class="panel-header">
            <h3 class="panel-title">＋ Kendi Kartını Ekle</h3>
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
                <input class="text-input" style="flex:1 1 140px;" name="topic" placeholder="Konu (ör. İş, Akademik)" value="Kişisel Destem" required />
                <input class="text-input" style="flex:1 1 140px;" name="grammarTag" placeholder="Gramer etiketi" value="Özel Cümle" />
              </div>
              <textarea class="textarea-input" style="min-height:68px;" name="tr" placeholder="Türkçe cümle (Ön yüz)..." required></textarea>
              <textarea class="textarea-input" style="min-height:68px;" name="en" placeholder="Doğal İngilizce çeviri (Arka yüz)..." required></textarea>
              <input class="text-input" name="grammarNote" placeholder="Kısa gramer notu (opsiyonel)" />
              <button type="submit" class="btn btn-primary">＋ Cümle Kartı Ekle</button>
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
              <button type="submit" class="btn btn-primary">＋ Kelime Kartı Ekle</button>
            </form>
          `
          }
        </section>

        <section class="panel">
          <div class="panel-header">
            <h3 class="panel-title">Özel Kartların (${customTotal})</h3>
          </div>
          ${
            customTotal === 0
              ? `<div class="muted small">Henüz özel kart eklemedin. Soldaki formdan veya Okuma Atölyesindeki kelimelerden tek tıkla ekleyebilirsin.</div>`
              : `
            <div style="display:flex;flex-direction:column;gap:10px;">
              ${state.customSentences
                .map(
                  (c) => `
                <div class="vocab-row-card">
                  <div class="flex-between">
                    <div class="flex-row">${levelBadge(c.level)} <span class="tag-chip">Cümle</span></div>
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
      </div>
    `;
  } else if (sState.tab === 'badges') {
    body = `
      <section class="panel">
        <div class="panel-header">
          <h3 class="panel-title">🏆 Başarımlar & Rozetler (${state.badgesUnlocked.length} / ${BADGES.length})</h3>
          <span class="small muted">Düzenli pratikle rozetlerin kilidini aç</span>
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
  } else {
    body = `
      <section class="panel" style="max-width:680px;">
        <div class="panel-header">
          <h3 class="panel-title">⚙️ Günlük Hedef & Veri Yedekleme</h3>
          <span class="tag-chip">Çevrimdışı Hazır</span>
        </div>

        <div style="margin-bottom:20px;">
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

        <div style="margin-bottom:20px;">
          <div class="small muted" style="font-weight:700;margin-bottom:8px;">Tam Yedek (B1–C1 + 3–8. Sınıf)</div>
          <div class="flex-row">
            <button type="button" class="btn btn-secondary btn-sm" id="exportJsonBtn">⬇ JSON Yedek İndir</button>
            <label class="btn btn-secondary btn-sm" style="cursor:pointer;">
              ⬆ Yedekten Geri Yükle
              <input type="file" id="importJsonInput" accept="application/json" style="display:none;" />
            </label>
          </div>
        </div>

        <div style="border-top:1px solid var(--border);padding-top:14px;">
          <div class="small muted" style="margin-bottom:8px;">Tüm B1–C1 XP, tekrar geçmişi ve özel kartlarını sıfırla:</div>
          <button type="button" class="btn btn-danger-soft btn-sm" id="resetProgressBtn">🗑 İlerlemeyi Sıfırla</button>
        </div>
      </section>
    `;
  }

  container.innerHTML = `${subStrip}${body}`;
  bindStudioEvents(container, ctx);
}

function bindStudioEvents(container, ctx) {
  const { state, grantXp, notify, refreshChrome } = ctx;

  container.querySelectorAll('[data-stab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sState.tab = btn.dataset.stab;
      playSfx('click', state.settings.sound);
      renderStudioView(container, ctx);
    });
  });

  container.querySelectorAll('[data-ftype]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sState.formType = btn.dataset.ftype;
      renderStudioView(container, ctx);
    });
  });

  container.querySelector('#addSentenceForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    state.customSentences.unshift({
      id: `custom-sent-${Date.now()}`,
      level: fd.get('level'),
      topic: String(fd.get('topic') || 'Kişisel Destem').trim(),
      grammarTag: String(fd.get('grammarTag') || 'Özel Cümle').trim(),
      tr: String(fd.get('tr')).trim(),
      en: String(fd.get('en')).trim(),
      alternatives: [],
      grammarNote: String(fd.get('grammarNote') || 'Özel çeviri kartı.').trim(),
      keyVocab: [],
      source: 'Kişisel Destem',
    });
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
    notify(`✓ “${word.word}” destene eklendi!`, 'xp');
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

  container.querySelectorAll('[data-resolve-err]').forEach((btn) => {
    btn.addEventListener('click', () => {
      resolveErrorEntry(state, btn.dataset.resolveErr);
      playSfx('success', state.settings.sound);
      notify('✓ Hata çözüldü!', 'xp');
      refreshChrome();
      renderStudioView(container, ctx);
    });
  });

  container.querySelectorAll('[data-err-reflect]').forEach((inp) => {
    inp.addEventListener('change', (e) => {
      updateErrorReflection(state, inp.dataset.errReflect, e.target.value);
    });
  });

  container.querySelector('#exportJsonBtn')?.addEventListener('click', () => {
    const bundle = {
      version: 2,
      exportedAt: new Date().toISOString(),
      personal: state,
      teacher: exportTeacherBackup(),
    };
    const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `linguaforge-tam-yedek-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('⬇ B1–C1 + 3–8. Sınıf tam yedeği indirildi.');
  });

  container.querySelector('#importJsonInput')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(String(reader.result));
        const personalData = imported.personal && typeof imported.personal.xp === 'number' ? imported.personal : imported;
        if (typeof personalData.xp !== 'number') throw new Error('Invalid');
        Object.assign(state, personalData);
        saveState(state);
        if (imported.teacher) importTeacherBackup(imported.teacher);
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

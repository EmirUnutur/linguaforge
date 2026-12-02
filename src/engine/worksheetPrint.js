/**
 * Printable A4 / PDF Worksheet Generator for 1-on-1 Tutoring
 * Opens a clean print-formatted document with:
 *   Page 1: Student Header, Grammar Mini-Box, Vocab Matching, Exercises, Sentence Practice & Homework
 *   Page 2: Teacher Answer Key (page-break separated so tutors can print Page 1 only for the student!)
 */
import { esc, shuffle } from './ui.js';

export function openPrintableWorksheet({ student, band, unit, cards, exercises, builders, retryCards }) {
  const today = new Date().toLocaleDateString('tr-TR');
  const vocabSample = cards.slice(0, 8);
  const shuffledTr = shuffle(vocabSample.map((c) => ({ id: c.id, tr: c.tr })));
  const exSample = exercises.slice(0, 6);
  const buildSample = builders.slice(0, 4);

  const html = `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8" />
  <title>LinguaForge Çalışma Kağıdı — ${esc(student.name || 'Öğrenci')}</title>
  <style>
    * { box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      color: #161B26;
      background: #FFFFFF;
      margin: 0;
      padding: 28px 34px;
      line-height: 1.5;
      font-size: 13.5px;
    }
    .no-print {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 16px;
      margin-bottom: 20px;
      background: #EDF6F3;
      border: 1px solid #B7DDD2;
      border-radius: 10px;
    }
    .print-btn {
      background: #185E4E;
      color: #FAF8F4;
      border: none;
      padding: 9px 18px;
      border-radius: 8px;
      font-weight: 700;
      cursor: pointer;
      font-size: 13px;
    }
    .sheet-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      border-bottom: 2px solid #161B26;
      padding-bottom: 10px;
      margin-bottom: 18px;
    }
    .sheet-title { font-size: 20px; font-weight: 800; margin: 0; }
    .sheet-sub { font-size: 12px; color: #4A5468; margin-top: 2px; }
    .meta-grid {
      display: flex;
      gap: 18px;
      font-size: 12.5px;
    }
    h2 {
      font-size: 14px;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      border-left: 4px solid #185E4E;
      padding-left: 8px;
      margin: 18px 0 10px;
    }
    .grammar-box {
      background: #F6F4EF;
      border: 1px solid #D4CDC0;
      border-radius: 8px;
      padding: 10px 14px;
      margin-bottom: 14px;
    }
    .formula-line { margin: 4px 0; font-size: 13px; }
    .formula-tag {
      display: inline-block;
      background: #E2F2EC;
      color: #185E4E;
      font-weight: 700;
      padding: 1px 7px;
      border-radius: 5px;
      margin-right: 8px;
      font-family: ui-monospace, monospace;
      font-size: 12px;
    }
    .match-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 12px;
    }
    .match-table td {
      padding: 6px 10px;
      border: 1px solid #E2E8F0;
      width: 50%;
    }
    .ex-item { margin-bottom: 9px; }
    .opt-line { color: #334155; font-size: 12.5px; margin-left: 16px; }
    .write-line {
      border-bottom: 1px dashed #64748B;
      height: 24px;
      margin: 4px 0 12px;
    }
    .hw-box {
      border: 1.5px solid #0D9488;
      background: #F0FDFA;
      border-radius: 8px;
      padding: 10px 14px;
      margin-top: 14px;
    }
    .answer-page {
      page-break-before: always;
      margin-top: 32px;
      padding-top: 18px;
      border-top: 2px dashed #94A3B8;
    }
    @media print {
      .no-print { display: none !important; }
      body { padding: 12mm 14mm; }
      .answer-page { border-top: none; margin-top: 0; padding-top: 0; }
    }
  </style>
</head>
<body>
  <div class="no-print">
    <div><strong>🖨️ Çalışma Kağıdı Hazır!</strong> (Sayfa 1: Öğrenci Kağıdı · Sayfa 2: Öğretmen Cevap Anahtarı)</div>
    <button class="print-btn" onclick="window.print()">🖨️ Yazdır / PDF Kaydet</button>
  </div>

  <header class="sheet-header">
    <div>
      <h1 class="sheet-title">LinguaForge — Çalışma Kağıdı</h1>
      <div class="sheet-sub">${esc(band.title)}${unit ? ` · Ünite ${unit.number}: ${esc(unit.title)} (${esc(unit.trTitle)})` : ''}</div>
    </div>
    <div class="meta-grid">
      <div><strong>Öğrenci:</strong> ${esc(student.name || '________________')}</div>
      <div><strong>Tarih:</strong> ${esc(today)}</div>
    </div>
  </header>

  ${
    unit
      ? `
    <div class="grammar-box">
      <strong>🖍️ ${esc(unit.grammarBoard.title)}</strong>
      ${unit.grammarBoard.formulas
        .map((f) => `<div class="formula-line"><span class="formula-tag">${esc(f.pattern)}</span> ${esc(f.example)}${f.tr ? ` <em>(${esc(f.tr)})</em>` : ''}</div>`)
        .join('')}
      ${
        unit.teachingGuide?.commonMistakes?.length
          ? `<div style="margin-top:8px;padding-top:6px;border-top:1px dashed #CBD5E1;font-size:12px;">
               <strong>⚠️ Dikkat Edilecek Tuzaklar:</strong>
               ${unit.teachingGuide.commonMistakes
                 .map((m) => `<div>❌ ${esc(m.wrong)} &nbsp;→&nbsp; ✅ <strong>${esc(m.right)}</strong> (${esc(m.why)})</div>`)
                 .join('')}
             </div>`
          : ''
      }
    </div>
  `
      : ''
  }

  <h2>1. Kelime Eşleştirme (İngilizce kelimeleri Türkçe anlamlarıyla eşleştir)</h2>
  <table class="match-table">
    ${vocabSample
      .map(
        (c, i) => `
      <tr>
        <td><strong>${i + 1}.</strong> ${c.emoji} ${esc(c.en)} &nbsp;&nbsp; ( ___ )</td>
        <td><strong>${String.fromCharCode(65 + i)})</strong> ${esc(shuffledTr[i].tr)}</td>
      </tr>
    `
      )
      .join('')}
  </table>

  <h2>2. Boşluk Doldurma & Çoktan Seçmeli Alıştırma</h2>
  ${exSample
    .map(
      (ex, i) => `
    <div class="ex-item">
      <div><strong>${i + 1}.</strong> ${esc(ex.prompt)}</div>
      <div class="opt-line">${ex.options.map((o, oi) => `<strong>${String.fromCharCode(65 + oi)})</strong> ${esc(o)}`).join(' &nbsp;&nbsp;&nbsp; ')}</div>
    </div>
  `
    )
    .join('')}

  <h2>3. Cümle Kurma (Türkçe cümleleri İngilizceye çevirerek yaz)</h2>
  ${buildSample
    .map(
      (b, i) => `
    <div><strong>${i + 1}.</strong> ${esc(b.tr)}</div>
    <div class="write-line"></div>
  `
    )
    .join('')}

  ${
    retryCards.length || student.homeworkText || unit?.teachingGuide?.homework
      ? `
    <div class="hw-box">
      <strong>📝 Ev Ödevi & Tekrar Notu</strong>
      ${retryCards.length ? `<div style="margin-top:4px;"><strong>Tekrar Kelimeleri:</strong> ${retryCards.map((c) => `${esc(c.en)} (${esc(c.tr)})`).join(', ')}</div>` : ''}
      ${
        student.homeworkText
          ? `<div style="margin-top:4px;white-space:pre-line;">${esc(student.homeworkText)}</div>`
          : unit?.teachingGuide?.homework
          ? `<div style="margin-top:4px;">${esc(unit.teachingGuide.homework)}</div>`
          : ''
      }
    </div>
  `
      : ''
  }

  <section class="answer-page">
    <h2>👩‍🏫 Öğretmen Cevap Anahtarı (Sayfa 2)</h2>
    <p><strong>1. Kelime Eşleştirme:</strong><br/>
      ${vocabSample
        .map((c, i) => {
          const letterIdx = shuffledTr.findIndex((x) => x.id === c.id);
          return `${i + 1}-${String.fromCharCode(65 + letterIdx)} (${esc(c.en)})`;
        })
        .join(' · ')}
    </p>
    <p><strong>2. Test Cevapları:</strong><br/>
      ${exSample.map((ex, i) => `${i + 1}. <strong>${esc(ex.answer)}</strong> — <em>${esc(ex.rule)}</em>`).join('<br/>')}
    </p>
    <p><strong>3. Cümle Kurma Cevapları:</strong><br/>
      ${buildSample.map((b, i) => `${i + 1}. ${esc(b.en)}`).join('<br/>')}
    </p>
  </section>
</body>
</html>`;

  const w = window.open('', '_blank', 'width=900,height=980');
  if (!w) return false;
  w.document.open();
  w.document.write(html);
  w.document.close();
  return true;
}

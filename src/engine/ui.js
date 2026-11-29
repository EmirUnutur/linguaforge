/**
 * Shared UI helpers (safe HTML escaping, shuffling, badges, diff rendering)
 */

export function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function levelBadge(level) {
  const safe = esc(level || 'B1');
  return `<span class="level-badge level-${safe}">${safe}</span>`;
}

export function renderDiffTokensHtml(diff) {
  return diff
    .map((tok) => {
      if (tok.type === 'ok') {
        return `<span class="diff-tok ok">${esc(tok.word)}</span>`;
      }
      if (tok.type === 'typo') {
        return `<span class="diff-tok typo" title="Senin yazdığın: ${esc(tok.userWord)}">${esc(tok.userWord)} → ${esc(tok.word)}</span>`;
      }
      if (tok.type === 'miss') {
        return `<span class="diff-tok miss" title="Eksik kelime">+ ${esc(tok.word)}</span>`;
      }
      return `<span class="diff-tok extra" title="Fazla kelime">${esc(tok.word)}</span>`;
    })
    .join('');
}

export function maskSentenceHint(sentence) {
  return sentence
    .split(' ')
    .map((word) => {
      const clean = word.replace(/[^a-zA-Z0-9']/g, '');
      if (clean.length <= 2) return word;
      return word[0] + '·'.repeat(Math.min(5, clean.length - 1));
    })
    .join(' ');
}

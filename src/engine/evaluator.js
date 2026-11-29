/**
 * Smart English Translation & Dictation Evaluator
 * - Expands common English contractions (don't <-> do not, etc.)
 * - Normalizes UK/US spelling variants (centre/center, analyse/analyze, ...)
 * - Evaluates against primary answer + all accepted alternatives
 * - Returns word-level LCS diff with Levenshtein typo detection & accuracy %
 */

const CONTRACTIONS = [
  [/\bcan't\b/g, 'cannot'],
  [/\bwon't\b/g, 'will not'],
  [/\bshan't\b/g, 'shall not'],
  [/\blet's\b/g, 'let us'],
  [/\bi'm\b/g, 'i am'],
  [/\byou're\b/g, 'you are'],
  [/\bwe're\b/g, 'we are'],
  [/\bthey're\b/g, 'they are'],
  [/\bisn't\b/g, 'is not'],
  [/\baren't\b/g, 'are not'],
  [/\bwasn't\b/g, 'was not'],
  [/\bweren't\b/g, 'were not'],
  [/\bdon't\b/g, 'do not'],
  [/\bdoesn't\b/g, 'does not'],
  [/\bdidn't\b/g, 'did not'],
  [/\bhaven't\b/g, 'have not'],
  [/\bhasn't\b/g, 'has not'],
  [/\bhadn't\b/g, 'had not'],
  [/\bwouldn't\b/g, 'would not'],
  [/\bcouldn't\b/g, 'could not'],
  [/\bshouldn't\b/g, 'should not'],
  [/\bmustn't\b/g, 'must not'],
  [/\bit's\b/g, 'it is'],
  [/\bthat's\b/g, 'that is'],
  [/\bthere's\b/g, 'there is'],
  [/\bhe's\b/g, 'he is'],
  [/\bshe's\b/g, 'she is'],
  [/\bi've\b/g, 'i have'],
  [/\bwe've\b/g, 'we have'],
  [/\bthey've\b/g, 'they have'],
  [/\byou've\b/g, 'you have'],
  [/\bi'll\b/g, 'i will'],
  [/\bwe'll\b/g, 'we will'],
  [/\byou'll\b/g, 'you will'],
  [/\bthey'll\b/g, 'they will'],
  [/\bhe'll\b/g, 'he will'],
  [/\bshe'll\b/g, 'she will'],
  [/\bi'd\b/g, 'i would'],
  [/\bwe'd\b/g, 'we would'],
  [/\bthey'd\b/g, 'they would'],
];

const UK_TO_US = {
  centre: 'center',
  colour: 'color',
  colours: 'colors',
  behaviour: 'behavior',
  labour: 'labor',
  favour: 'favor',
  neighbour: 'neighbor',
  neighbourhood: 'neighborhood',
  neighbourhoods: 'neighborhoods',
  programme: 'program',
  programmes: 'programs',
  cancelled: 'canceled',
  cancelling: 'canceling',
  organise: 'organize',
  organised: 'organized',
  organisations: 'organizations',
  organisation: 'organization',
  analyse: 'analyze',
  analysed: 'analyzed',
  realise: 'realize',
  realised: 'realized',
  scrutinise: 'scrutinize',
  prioritise: 'prioritize',
  minimise: 'minimize',
  maximise: 'maximize',
  travelling: 'traveling',
  travelled: 'traveled',
};

export function normalizeText(str) {
  let clean = (str || '')
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/[“”"]/g, '')
    .replace(/[—–-]/g, ' ')
    .replace(/[.,!?;:()[\]]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  for (const [pattern, replacement] of CONTRACTIONS) {
    clean = clean.replace(pattern, replacement);
  }

  return clean
    .split(' ')
    .filter(Boolean)
    .map((w) => UK_TO_US[w] || w);
}

function levenshtein(a, b) {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

function alignWords(userTokens, targetTokens) {
  const m = userTokens.length;
  const n = targetTokens.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (userTokens[i] === targetTokens[j]) {
        dp[i][j] = dp[i + 1][j + 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  const diff = [];
  let i = 0;
  let j = 0;
  let matchedWeight = 0;

  while (i < m && j < n) {
    if (userTokens[i] === targetTokens[j]) {
      diff.push({ type: 'ok', word: targetTokens[j] });
      matchedWeight += 1;
      i++;
      j++;
    } else if (
      dp[i + 1][j] === dp[i][j + 1] &&
      levenshtein(userTokens[i], targetTokens[j]) <= (targetTokens[j].length >= 5 ? 2 : 1)
    ) {
      diff.push({ type: 'typo', userWord: userTokens[i], word: targetTokens[j] });
      matchedWeight += 0.72;
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      diff.push({ type: 'extra', word: userTokens[i] });
      i++;
    } else {
      diff.push({ type: 'miss', word: targetTokens[j] });
      j++;
    }
  }

  while (i < m) {
    diff.push({ type: 'extra', word: userTokens[i++] });
  }
  while (j < n) {
    diff.push({ type: 'miss', word: targetTokens[j++] });
  }

  const extraPenalty = diff.filter((d) => d.type === 'extra').length * 0.25;
  const denom = Math.max(1, targetTokens.length);
  const score = Math.max(0, Math.min(100, Math.round(((matchedWeight - extraPenalty) / denom) * 100)));

  return { diff, score };
}

export function evaluateTranslation(userInput, primaryTarget, alternatives = []) {
  const userTokens = normalizeText(userInput);
  const candidates = [primaryTarget, ...(alternatives || [])].filter(Boolean);

  if (userTokens.length === 0) {
    return {
      score: 0,
      tier: 'miss',
      bestTarget: primaryTarget,
      diff: normalizeText(primaryTarget).map((w) => ({ type: 'miss', word: w })),
      feedback: 'Önce çevirini yaz veya ipucu al.',
    };
  }

  let best = null;
  for (const cand of candidates) {
    const targetTokens = normalizeText(cand);
    const res = alignWords(userTokens, targetTokens);
    if (!best || res.score > best.score) {
      best = { ...res, bestTarget: cand };
    }
  }

  let tier = 'miss';
  let feedback = 'Yapıyı incele ve eksik kelimelere odaklanarak tekrar dene.';
  if (best.score === 100) {
    tier = 'perfect';
    feedback = 'Kusursuz çeviri! Doğal İngilizce yapıyı tam yakaladın.';
  } else if (best.score >= 90) {
    tier = 'perfect';
    feedback = 'Harika! Neredeyse birebir doğru, ufak bir yazım/ek farkı var.';
  } else if (best.score >= 70) {
    tier = 'close';
    feedback = 'Çok yaklaştın! Turuncu ve kırmızı işaretli noktalara göz at.';
  }

  return { ...best, tier, feedback };
}

export function evaluateSingleWord(userInput, targetWord) {
  const u = normalizeText(userInput).join(' ');
  const t = normalizeText(targetWord).join(' ');
  if (!u) return { exact: false, close: false, score: 0 };
  if (u === t) return { exact: true, close: true, score: 100 };
  const dist = levenshtein(u, t);
  if (dist <= (t.length >= 6 ? 2 : 1)) {
    return { exact: false, close: true, score: 80 };
  }
  return { exact: false, close: false, score: 0 };
}

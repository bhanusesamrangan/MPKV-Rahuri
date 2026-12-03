import { SEARCH_INDEX, SearchItem, SearchCategory } from './searchData';

export type { SearchItem, SearchCategory };

export interface SearchResult extends SearchItem {
  score: number;
  matchedField?: 'title' | 'keywords' | 'description' | 'category' | 'content';
  matchedSnippet?: string;
}

interface RawCorpusRecord {
  id: string;
  href: string;
  title: { en: string; mr: string };
  subtitle?: { en: string; mr: string };
  category: SearchCategory;
  categoryLabel: { en: string; mr: string };
  bodyEn?: string;
  bodyMr?: string;
}

interface PreparedSearchRecord {
  item: SearchItem;
  titleEn: string;
  titleMr: string;
  titleEnWords: string;
  titleMrWords: string;
  bodyEnRaw: string;
  bodyMrRaw: string;
  bodyWordsStr: string;
  keywords: string[];
  catEn: string;
  catMr: string;
  subtitleEn: string;
  subtitleMr: string;
  wordSet: Set<string>;
}

const WORD_SPLIT_RE = /[^\p{L}\p{M}\p{N}]+/u;
const OUTER_PUNCT_RE = /^[^\p{L}\p{M}\p{N}]+|[^\p{L}\p{M}\p{N}]+$/gu;

function normalizeText(text: string): string {
  return (text || '').toLowerCase().trim();
}

/**
 * Splits text into complete Unicode whole-word tokens (preserving Devanagari matras).
 */
export function tokenizeWords(text: string): string[] {
  return normalizeText(text).split(WORD_SPLIT_RE).filter(Boolean);
}

function tokenizeSurfaceWords(text: string): string[] {
  return normalizeText(text)
    .split(/\s+/)
    .map((part) => part.replace(OUTER_PUNCT_RE, ''))
    .filter(Boolean);
}

function addTokensToSet(text: string, target: Set<string>): void {
  if (!text) return;
  for (const w of tokenizeWords(text)) {
    target.add(w);
  }
  for (const sw of tokenizeSurfaceWords(text)) {
    target.add(sw);
  }
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Extracts a concise context excerpt centered around the matched whole-word phrase or token.
 */
function extractMatchedSnippet(
  bodyEnRaw: string,
  bodyMrRaw: string,
  phraseWords: string[],
  activeLang: 'mr' | 'en'
): string | undefined {
  if (phraseWords.length === 0) return undefined;

  const orderedSources =
    activeLang === 'mr' ? [bodyMrRaw, bodyEnRaw] : [bodyEnRaw, bodyMrRaw];

  const exactPhrase = phraseWords.join('[^\\p{L}\\p{M}\\p{N}]+');
  const firstWord = escapeRegExp(phraseWords[0]);
  const phraseRe =
    phraseWords.length > 1
      ? new RegExp(`(^|[^\\p{L}\\p{M}\\p{N}])(${exactPhrase})(?=$|[^\\p{L}\\p{M}\\p{N}])`, 'iu')
      : null;
  const wordRe = new RegExp(
    `(^|[^\\p{L}\\p{M}\\p{N}])(${firstWord})(?=$|[^\\p{L}\\p{M}\\p{N}])`,
    'iu'
  );

  for (const src of orderedSources) {
    if (!src) continue;
    const m = (phraseRe && phraseRe.exec(src)) || wordRe.exec(src);
    if (!m) continue;

    const matchStart = m.index + m[1].length;
    const matchEnd = matchStart + m[2].length;
    const start = Math.max(0, matchStart - 55);
    const end = Math.min(src.length, matchEnd + 95);

    let snippet = src.slice(start, end).replace(/\s*\|\s*/g, ' • ').trim();
    if (start > 0) snippet = `…${snippet}`;
    if (end < src.length) snippet = `${snippet}…`;
    return snippet;
  }

  return undefined;
}

function prepareRecord(item: SearchItem, bodyEnRaw = '', bodyMrRaw = ''): PreparedSearchRecord {
  const titleEn = normalizeText(item.title.en);
  const titleMr = normalizeText(item.title.mr);
  const subtitleEn = normalizeText(item.subtitle?.en || '');
  const subtitleMr = normalizeText(item.subtitle?.mr || '');
  const descEn = normalizeText(item.description?.en || '');
  const descMr = normalizeText(item.description?.mr || '');
  const catEn = normalizeText(item.categoryLabel.en);
  const catMr = normalizeText(item.categoryLabel.mr);
  const keywords = (item.keywords || []).map(normalizeText);

  const wordSet = new Set<string>();
  addTokensToSet(titleEn, wordSet);
  addTokensToSet(titleMr, wordSet);
  addTokensToSet(subtitleEn, wordSet);
  addTokensToSet(subtitleMr, wordSet);
  addTokensToSet(descEn, wordSet);
  addTokensToSet(descMr, wordSet);
  addTokensToSet(catEn, wordSet);
  addTokensToSet(catMr, wordSet);
  for (const kw of keywords) {
    addTokensToSet(kw, wordSet);
  }
  addTokensToSet(bodyEnRaw, wordSet);
  addTokensToSet(bodyMrRaw, wordSet);

  const titleEnWords = ` ${tokenizeWords(titleEn).join(' ')} `;
  const titleMrWords = ` ${tokenizeWords(titleMr).join(' ')} `;
  const bodyTokens = [
    ...tokenizeWords(descEn),
    ...tokenizeWords(descMr),
    ...tokenizeWords(bodyEnRaw),
    ...tokenizeWords(bodyMrRaw),
  ];
  const bodyWordsStr = ` ${bodyTokens.join(' ')} `;

  return {
    item,
    titleEn,
    titleMr,
    titleEnWords,
    titleMrWords,
    bodyEnRaw,
    bodyMrRaw,
    bodyWordsStr,
    keywords,
    catEn,
    catMr,
    subtitleEn,
    subtitleMr,
    wordSet,
  };
}

let cachedPreparedRecords: PreparedSearchRecord[] | null = null;
let fullCorpusLoaded = false;
let corpusLoadPromise: Promise<boolean> | null = null;

function buildInitialRecords(): PreparedSearchRecord[] {
  return SEARCH_INDEX.map((item) => prepareRecord(item));
}

function getPreparedRecords(): PreparedSearchRecord[] {
  if (!cachedPreparedRecords) {
    cachedPreparedRecords = buildInitialRecords();
  }
  return cachedPreparedRecords;
}

export function isFullCorpusLoaded(): boolean {
  return fullCorpusLoaded;
}

/**
 * Lazily fetches the generated full-website corpus (/search/site-corpus.json) and merges
 * full-page English & Marathi text into the word-to-word search index.
 */
export async function ensureFullCorpusLoaded(): Promise<boolean> {
  if (fullCorpusLoaded) return true;
  if (typeof window === 'undefined') return false;
  if (corpusLoadPromise) return corpusLoadPromise;

  corpusLoadPromise = (async () => {
    try {
      const res = await fetch('/search/site-corpus.json', { cache: 'force-cache' });
      if (!res.ok) return false;
      const json = (await res.json()) as { records?: RawCorpusRecord[] };
      const rawRecords = json.records || [];

      const byHref = new Map<string, RawCorpusRecord>();
      for (const r of rawRecords) {
        if (r.href) byHref.set(r.href, r);
      }

      const merged: PreparedSearchRecord[] = [];
      const seenHrefs = new Set<string>();

      for (const item of SEARCH_INDEX) {
        const match = byHref.get(item.href);
        if (match) {
          seenHrefs.add(item.href);
          merged.push(prepareRecord(item, match.bodyEn || '', match.bodyMr || ''));
        } else {
          merged.push(prepareRecord(item));
        }
      }

      for (const r of rawRecords) {
        if (!seenHrefs.has(r.href)) {
          seenHrefs.add(r.href);
          const item: SearchItem = {
            id: r.id,
            title: r.title,
            subtitle: r.subtitle,
            href: r.href,
            category: r.category || 'pages',
            categoryLabel: r.categoryLabel || {
              en: 'University Pages',
              mr: 'विद्यापीठ पृष्ठे',
            },
          };
          merged.push(prepareRecord(item, r.bodyEn || '', r.bodyMr || ''));
        }
      }

      cachedPreparedRecords = merged;
      fullCorpusLoaded = true;
      return true;
    } catch {
      return false;
    } finally {
      corpusLoadPromise = null;
    }
  })();

  return corpusLoadPromise;
}

function scorePreparedRecord(
  rec: PreparedSearchRecord,
  normQuery: string,
  wordTokens: string[],
  surfaceTokens: string[],
  activeLang: 'mr' | 'en'
): SearchResult | null {
  if (wordTokens.length === 0 && surfaceTokens.length === 0) return null;

  const effectiveTokens = surfaceTokens.length > 0 ? surfaceTokens : wordTokens;
  // Every word in query must match as an exact whole word in the record's full corpus
  const allWordsMatch =
    wordTokens.every((t) => rec.wordSet.has(t)) ||
    effectiveTokens.every((t) => rec.wordSet.has(t));

  if (!allWordsMatch) return null;

  const wordPhrase = wordTokens.join(' ');
  const spacedPhrase = ` ${wordPhrase} `;

  let score = 0;
  let matchedField: SearchResult['matchedField'] = 'content';

  // 1. Exact & Phrase Title Matches
  if (rec.titleEn === normQuery || rec.titleMr === normQuery) {
    score += 250;
    matchedField = 'title';
  } else if (
    wordPhrase &&
    (rec.titleEnWords.includes(spacedPhrase) || rec.titleMrWords.includes(spacedPhrase))
  ) {
    score += 180;
    matchedField = 'title';
  } else if (
    wordTokens.every(
      (t) => rec.titleEnWords.includes(` ${t} `) || rec.titleMrWords.includes(` ${t} `)
    )
  ) {
    score += 130;
    matchedField = 'title';
  } else if (
    wordTokens.some(
      (t) => rec.titleEnWords.includes(` ${t} `) || rec.titleMrWords.includes(` ${t} `)
    )
  ) {
    score += 70;
    matchedField = 'title';
  }

  // 2. Exact & Word-to-Word Keyword Matches
  const exactKw = rec.keywords.some((k) => k === normQuery);
  const wholeWordKw = rec.keywords.some((k) => {
    const kWords = ` ${tokenizeWords(k).join(' ')} `;
    return wordTokens.every((t) => kWords.includes(` ${t} `));
  });

  if (exactKw) {
    score += 100;
    if (matchedField !== 'title') matchedField = 'keywords';
  } else if (wholeWordKw) {
    score += 65;
    if (matchedField !== 'title') matchedField = 'keywords';
  }

  // 3. Consecutive Word-to-Word Phrase Match inside Full-Site Body
  if (wordTokens.length > 1 && rec.bodyWordsStr.includes(spacedPhrase)) {
    score += 120;
    if (matchedField !== 'title') matchedField = 'content';
  }

  // 4. Category & Subtitle Word Match
  const catWords = ` ${tokenizeWords(`${rec.catEn} ${rec.catMr}`).join(' ')} `;
  const subWords = ` ${tokenizeWords(`${rec.subtitleEn} ${rec.subtitleMr}`).join(' ')} `;
  if (wordTokens.every((t) => catWords.includes(` ${t} `))) {
    score += 40;
    if (matchedField === 'content') matchedField = 'category';
  }
  if (wordTokens.every((t) => subWords.includes(` ${t} `))) {
    score += 30;
  }

  // 5. Base Body Content Match Score
  if (wordTokens.every((t) => rec.bodyWordsStr.includes(` ${t} `))) {
    score += 35;
  }

  // 6. Language Affinity & Priority Boost
  if (
    activeLang === 'mr' &&
    wordTokens.some((t) => rec.titleMrWords.includes(` ${t} `) || rec.bodyMrRaw.toLowerCase().includes(t))
  ) {
    score += 10;
  } else if (
    activeLang === 'en' &&
    wordTokens.some((t) => rec.titleEnWords.includes(` ${t} `) || rec.bodyEnRaw.toLowerCase().includes(t))
  ) {
    score += 10;
  }

  if (rec.item.badge) {
    score += 5;
  }

  if (score <= 0) score = 20;

  const matchedSnippet = extractMatchedSnippet(
    rec.bodyEnRaw,
    rec.bodyMrRaw,
    wordTokens.length > 0 ? wordTokens : surfaceTokens,
    activeLang
  );

  return {
    ...rec.item,
    score,
    matchedField,
    matchedSnippet,
  };
}

/**
 * Searches the entire website corpus using word-to-word matching and relevance scoring.
 */
export function searchPortal(
  query: string,
  category: SearchCategory = 'all',
  activeLang: 'mr' | 'en' = 'mr'
): SearchResult[] {
  const normQuery = normalizeText(query);
  if (!normQuery) return [];

  const wordTokens = tokenizeWords(normQuery);
  const surfaceTokens = tokenizeSurfaceWords(normQuery);
  if (wordTokens.length === 0 && surfaceTokens.length === 0) return [];

  const records = getPreparedRecords();
  const results: SearchResult[] = [];

  for (const rec of records) {
    if (category !== 'all' && rec.item.category !== category) {
      continue;
    }

    const scored = scorePreparedRecord(rec, normQuery, wordTokens, surfaceTokens, activeLang);
    if (scored && scored.score > 0) {
      results.push(scored);
    }
  }

  return results.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    const titleA = activeLang === 'mr' ? a.title.mr : a.title.en;
    const titleB = activeLang === 'mr' ? b.title.mr : b.title.en;
    return titleA.localeCompare(titleB);
  });
}

/**
 * Gets fast top word-to-word suggestions for autocomplete dropdown.
 */
export function getSearchSuggestions(
  query: string,
  limit: number = 8,
  activeLang: 'mr' | 'en' = 'mr'
): SearchResult[] {
  const results = searchPortal(query, 'all', activeLang);
  return results.slice(0, limit);
}

/**
 * Returns popular searches when search box is focused with empty query.
 */
export function getPopularSearches(activeLang: 'mr' | 'en' = 'mr'): {
  label: string;
  query: string;
  category: SearchCategory;
}[] {
  if (activeLang === 'mr') {
    return [
      { label: 'बियाणे उपलब्धता', query: 'बियाणे', category: 'farmer' },
      { label: 'भरती व जाहिराती', query: 'भरती', category: 'notices' },
      { label: 'ई-निविदा', query: 'निविदा', category: 'notices' },
      { label: 'घटक महाविद्यालये', query: 'महाविद्यालये', category: 'academics' },
      { label: 'संशोधन पीक वाण', query: 'वाण', category: 'research' },
      { label: 'माहिती अधिकार (RTI)', query: 'माहिती अधिकार', category: 'pages' },
      { label: 'कुलगुरू दालन', query: 'कुलगुरू', category: 'governance' },
      { label: 'केंद्रीय ग्रंथालय', query: 'ग्रंथालय', category: 'facilities' },
    ];
  }

  return [
    { label: 'Seed Availability', query: 'seed', category: 'farmer' },
    { label: 'Recruitment & Jobs', query: 'recruitment', category: 'notices' },
    { label: 'E-Tenders', query: 'tender', category: 'notices' },
    { label: 'Constituent Colleges', query: 'colleges', category: 'academics' },
    { label: 'Crop Varieties', query: 'variety', category: 'research' },
    { label: 'Transparency & RTI', query: 'rti', category: 'pages' },
    { label: 'Vice Chancellor Desk', query: 'vc desk', category: 'governance' },
    { label: 'Central Library', query: 'library', category: 'facilities' },
  ];
}

/**
 * Categories list for search results filter tabs.
 */
export function getAllCategories(activeLang: 'mr' | 'en' = 'mr'): {
  id: SearchCategory;
  label: string;
}[] {
  if (activeLang === 'mr') {
    return [
      { id: 'all', label: 'सर्व निकाल' },
      { id: 'pages', label: 'विद्यापीठ पृष्ठे' },
      { id: 'farmer', label: 'शेतकरी व बियाणे' },
      { id: 'research', label: 'संशोधन व अवजारे' },
      { id: 'academics', label: 'शिक्षण व महाविद्यालये' },
      { id: 'notices', label: 'सूचना, भरती व निविदा' },
      { id: 'extension', label: 'विस्तार व केव्हीके' },
      { id: 'facilities', label: 'ग्रंथालय व सुविधा' },
      { id: 'governance', label: 'प्रशासन व अधिकारी' },
      { id: 'services', label: 'मदत व संपर्क' },
    ];
  }

  return [
    { id: 'all', label: 'All Results' },
    { id: 'pages', label: 'University Pages' },
    { id: 'farmer', label: 'Farmer & Seeds' },
    { id: 'research', label: 'Research & Implements' },
    { id: 'academics', label: 'Academics & Colleges' },
    { id: 'notices', label: 'Notices, Jobs & Tenders' },
    { id: 'extension', label: 'Extension & KVKs' },
    { id: 'facilities', label: 'Library & Facilities' },
    { id: 'governance', label: 'Governance & Officers' },
    { id: 'services', label: 'Helpline & Contacts' },
  ];
}

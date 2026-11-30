import { SEARCH_INDEX, SearchItem, SearchCategory } from './searchData';

export type { SearchItem, SearchCategory };

export interface SearchResult extends SearchItem {
  score: number;
  matchedField?: 'title' | 'keywords' | 'description' | 'category';
}

/**
 * Normalizes text for case-insensitive and whitespace-safe matching
 */
function normalizeText(text: string): string {
  return (text || '').toLowerCase().trim();
}

/**
 * Checks if search tokens match the item and calculates a relevance score
 */
function scoreItem(
  item: SearchItem,
  query: string,
  tokens: string[],
  activeLang: 'mr' | 'en'
): SearchResult | null {
  const normQuery = normalizeText(query);
  if (!normQuery) return null;

  const titleEn = normalizeText(item.title.en);
  const titleMr = normalizeText(item.title.mr);
  const subtitleEn = normalizeText(item.subtitle?.en || '');
  const subtitleMr = normalizeText(item.subtitle?.mr || '');
  const descEn = normalizeText(item.description?.en || '');
  const descMr = normalizeText(item.description?.mr || '');
  const catEn = normalizeText(item.categoryLabel.en);
  const catMr = normalizeText(item.categoryLabel.mr);
  const keywords = (item.keywords || []).map(normalizeText);

  // Combine full text corpus for multi-token validation
  const fullCorpus = [
    titleEn,
    titleMr,
    subtitleEn,
    subtitleMr,
    descEn,
    descMr,
    catEn,
    catMr,
    ...keywords
  ].join(' ');

  // All tokens must be present in the corpus
  const allTokensMatch = tokens.every((token) => fullCorpus.includes(token));
  if (!allTokensMatch) return null;

  let score = 0;
  let matchedField: 'title' | 'keywords' | 'description' | 'category' = 'description';

  // 1. Exact Title Match
  if (titleEn === normQuery || titleMr === normQuery) {
    score += 150;
    matchedField = 'title';
  }
  // Title Starts with query
  else if (titleEn.startsWith(normQuery) || titleMr.startsWith(normQuery)) {
    score += 100;
    matchedField = 'title';
  }
  // Title Word Starts with query
  else if (
    titleEn.split(/\s+/).some((w) => w.startsWith(normQuery)) ||
    titleMr.split(/\s+/).some((w) => w.startsWith(normQuery))
  ) {
    score += 80;
    matchedField = 'title';
  }
  // Substring in Title
  else if (titleEn.includes(normQuery) || titleMr.includes(normQuery)) {
    score += 60;
    matchedField = 'title';
  }
  // All tokens present in Title (for multi-word queries like 'pune college' or 'harbhara van')
  else if (tokens.length > 1 && tokens.every((t) => titleEn.includes(t) || titleMr.includes(t))) {
    score += 65;
    matchedField = 'title';
  }

  // 2. Keywords Match
  const exactKw = keywords.some((k) => k === normQuery);
  const startsKw = keywords.some((k) => k.startsWith(normQuery));
  const includesKw = keywords.some((k) => k.includes(normQuery));

  if (exactKw) {
    score += 55;
    if (matchedField !== 'title') matchedField = 'keywords';
  } else if (startsKw) {
    score += 40;
    if (matchedField !== 'title') matchedField = 'keywords';
  } else if (includesKw) {
    score += 25;
    if (matchedField !== 'title') matchedField = 'keywords';
  }

  // 3. Category Match
  if (catEn.includes(normQuery) || catMr.includes(normQuery)) {
    score += 35;
    if (matchedField === 'description') matchedField = 'category';
  }

  // 4. Subtitle Match
  if (subtitleEn.includes(normQuery) || subtitleMr.includes(normQuery)) {
    score += 25;
  }

  // 5. Description Match
  if (descEn.includes(normQuery) || descMr.includes(normQuery)) {
    score += 15;
  }

  // 6. Language Affinity Boost
  if (activeLang === 'mr' && (titleMr.includes(normQuery) || catMr.includes(normQuery))) {
    score += 10;
  } else if (activeLang === 'en' && (titleEn.includes(normQuery) || catEn.includes(normQuery))) {
    score += 10;
  }

  // Extra boost for high-priority portals and services
  if (item.badge) {
    score += 5;
  }

  return {
    ...item,
    score,
    matchedField
  };
}

/**
 * Searches the entire portal index with relevance scoring and category filtering
 */
export function searchPortal(
  query: string,
  category: SearchCategory = 'all',
  activeLang: 'mr' | 'en' = 'mr'
): SearchResult[] {
  const cleanQuery = query.trim();
  if (!cleanQuery) return [];

  const tokens = cleanQuery
    .toLowerCase()
    .split(/\s+/)
    .filter((t) => t.length > 0);

  const results: SearchResult[] = [];

  for (const item of SEARCH_INDEX) {
    if (category !== 'all' && item.category !== category) {
      continue;
    }

    const scored = scoreItem(item, cleanQuery, tokens, activeLang);
    if (scored && scored.score > 0) {
      results.push(scored);
    }
  }

  // Sort descending by score, then alphabetically by title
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
 * Gets fast top suggestions for autocomplete dropdown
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
 * Returns popular searches when search box is focused with empty query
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
      { label: 'केंद्रीय ग्रंथालय', query: 'ग्रंथालय', category: 'facilities' }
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
    { label: 'Central Library', query: 'library', category: 'facilities' }
  ];
}

/**
 * Categories list for search results filter tabs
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
      { id: 'services', label: 'मदत व संपर्क' }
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
    { id: 'services', label: 'Helpline & Contacts' }
  ];
}

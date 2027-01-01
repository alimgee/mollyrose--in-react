import { useEffect, useState } from 'react';
import { NEWS_JSON_URL } from '../config.js';
import fallback from '../data/news-fallback.json';

function isValidNews(data) {
  return (
    data &&
    Array.isArray(data.articles) &&
    data.articles.every(
      (item) => item && typeof item.name === 'string' && typeof item.link === 'string',
    )
  );
}

/**
 * Loads the news list from NEWS_JSON_URL at runtime.
 *
 * Starts from the bundled fallback so the page renders instantly and
 * never appears empty, then swaps in the live list when it arrives.
 * `cache: 'no-cache'` means the browser revalidates with GitHub on
 * every load (a cheap conditional request), so a newly committed
 * news item shows up on the next page load without any redeploy.
 */
function parseArticleDate(value) {
  if (typeof value !== 'string') return null;
  const cleaned = value.replace(/(\d+)(st|nd|rd|th)/gi, '$1');
  const time = Date.parse(cleaned);
  return Number.isNaN(time) ? null : time;
}

function newestFirst(items) {
  return items
    .map((item, index) => ({ item, index, time: parseArticleDate(item.date) }))
    .sort((a, b) => {
      if (a.time === null && b.time === null) return a.index - b.index;
      if (a.time === null) return 1;
      if (b.time === null) return -1;
      return b.time - a.time || a.index - b.index;
    })
    .map(({ item }) => item);
}

function splitByStatus(data) {
  const all = Array.isArray(data.articles) ? data.articles : [];
  const legacyArchived = Array.isArray(data.archived) ? data.archived : [];
  return {
    articles: newestFirst(all.filter((item) => item.status !== 'archived')),
    archived: newestFirst([
      ...all.filter((item) => item.status === 'archived'),
      ...legacyArchived,
    ]),
  };
}

export function useNews() {
  const [news, setNews] = useState(() => splitByStatus(fallback));

  useEffect(() => {
    let cancelled = false;
    fetch(`${NEWS_JSON_URL}?t=${Date.now()}`, { cache: 'no-cache' })
      .then((response) => {
        if (!response.ok) throw new Error(`News fetch failed: ${response.status}`);
        return response.json();
      })
      .then((data) => {
        if (!cancelled && isValidNews(data)) {
          setNews(splitByStatus(data));
        }
      })
      .catch(() => {
        // Keep the bundled fallback; the page must never render empty.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return news;
}

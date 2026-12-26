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
function splitByStatus(data) {
  const all = Array.isArray(data.articles) ? data.articles : [];
  const legacyArchived = Array.isArray(data.archived) ? data.archived : [];
  return {
    articles: all.filter((item) => item.status !== 'archived'),
    archived: [
      ...all.filter((item) => item.status === 'archived'),
      ...legacyArchived,
    ],
  };
}

export function useNews() {
  const [news, setNews] = useState(() => splitByStatus(fallback));

  useEffect(() => {
    let cancelled = false;
    fetch(NEWS_JSON_URL, { cache: 'no-cache' })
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

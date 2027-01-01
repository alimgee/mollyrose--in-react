/**
 * Site configuration.
 *
 * NEWS_JSON_URL is where the live news list is fetched from at runtime.
 * It points at a small separate GitHub repository that holds only
 * news.json, so adding a news item is just an edit on GitHub — the
 * website itself never needs to be rebuilt or redeployed, and it
 * costs nothing. See NEWS.md for the plain-English steps.
 *
 * If this URL is unreachable (or the file is malformed), the site
 * quietly falls back to the copy bundled in src/data/news-fallback.json.
 */
export const NEWS_JSON_URL =
  'https://raw.githubusercontent.com/alimgee/mollyrose-news/main/news.json';

/**
 * Approved family stories, fetched at runtime from the same repo as
 * the news. Approving a story is an edit to stories.json (via Decap
 * at /admin or on GitHub) — no redeploy, no Netlify credits.
 */
export const STORIES_JSON_URL =
  'https://raw.githubusercontent.com/alimgee/mollyrose-news/main/stories.json';

/**
 * Google Analytics 4 measurement ID (looks like 'G-XXXXXXXXXX').
 * Paste the ID from the GA4 property here to switch analytics on;
 * while this is empty, no analytics script is loaded at all.
 */
export const GA4_MEASUREMENT_ID = 'G-2G3GJVRRX3';

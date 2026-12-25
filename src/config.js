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

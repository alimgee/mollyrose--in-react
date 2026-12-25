# Adding a news item (no redeploy, no cost)

The News page does **not** bake its articles into the website build.
When someone opens the News page (or the homepage, for the latest
item), the site fetches the list live from a small file called
`news.json` that lives in its own GitHub repository:

    https://github.com/alimgee/mollyrose-news

So adding news is just editing that one file on GitHub. Netlify
never rebuilds, nothing is redeployed, and it costs nothing.

## One-time setup (once only)

1. On GitHub, create a new **public** repository called
   `mollyrose-news` (default branch `main`).
2. Upload the `news.json` file from the root of this website repo
   into it (GitHub: **Add file → Upload files**). It already
   contains every current and archived article.
3. That's it. The site is already configured to fetch from
   `https://raw.githubusercontent.com/alimgee/mollyrose-news/main/news.json`
   (the address lives in `src/config.js` if it ever needs changing).

Until that repository exists, the site quietly shows the copy of the
news bundled with the build (`src/data/news-fallback.json`), so the
page is never empty.

## Adding an item, step by step

1. Open `news.json` in the `mollyrose-news` repo on github.com
   (or in the GitHub phone app).
2. Click the pencil (**Edit**) icon.
3. Paste a new entry at the **top** of the `"articles"` list,
   following the same shape as the others:

   ```json
   {
     "name": "Headline of the article",
     "content": "A sentence or two about it.............",
     "link": "https://example.com/the-article",
     "date": "26th Dec 2026",
     "provider": "Irish Times"
   },
   ```

   Mind the comma after the closing `}` — every entry except the
   very last one in the list needs one.
4. Click **Commit changes** (the default message is fine).
5. Reload mollyrose.ie — the new item is there. The homepage card
   automatically shows whatever is first in the list.

To archive an old item, move its block from `"articles"` into the
`"archived"` list further down the same file.

## How fresh is it?

The site fetches with the browser setting `cache: 'no-cache'`, which
means every page load asks GitHub "has this changed?" before using a
cached copy. In practice: commit on GitHub, reload the page, see the
new item. No waiting for a deploy, ever.

If the fetch ever fails (GitHub down, a typo breaks the JSON), the
site falls back to the bundled copy rather than showing an empty
page — so a mistake in `news.json` can't break the News page, it
just means the newest items wait until the file is fixed.

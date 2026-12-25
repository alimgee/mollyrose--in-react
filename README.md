![Netlify Status](https://api.netlify.com/api/v1/badges/f3884f0a-519e-485d-ad31-7410655c1eae/deploy-status)

This is the source code for my childhood cancer advocacy site www.mollyrose.ie.

### Features
 - Built with React (Vite).
 - Fully responsive, custom CSS in the site's rose/cream colours.
 - Uses react-router for individual page load.
 - Meta description and titles set per page.
 - News items are fetched live from a separate `news.json` on GitHub,
   so adding news needs no redeploy — see [NEWS.md](NEWS.md).
 - All content self written.

### Running it
 - `npm install`
 - `npm run dev` for local development
 - `npm run build` produces the production site in `dist/`

### Build and deployment
The site is built using React and utilizes a serverless auto deployment service (Netlify).
Build settings live in `netlify.toml` (build command `npm run build`, publish `dist`,
SPA redirect so page URLs work on refresh).

#### Disclaimer
The content of this website is intended to inform. but does not give medical advice. Please see your doctor if you have concerns.

Website content is property of Alan Mc Gee and cannot be reproduced without owners consent.

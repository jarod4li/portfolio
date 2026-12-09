# Portfolio

Jared Rodriguez's developer portfolio: a single-page site built with **React 18 + TypeScript + Vite** and hosted on **Cloudflare**.

**Live:** https://portfolio.jarod4li.workers.dev

## Editing content

All of the text (profile, about, projects, skills) lives in [`src/content.ts`](src/content.ts), so editing it never means touching layout code.

Placeholder text is wrapped in `draft("…")`. While `npm run dev` is running it shows with a dashed orange outline, so you can see what still needs your own words. Once you've rewritten a piece, replace `draft("…")` with a plain string. Production builds never show the outline.

Contact links (`linkedin`, `email`, `resume`) are hidden while they're empty strings.

## Develop

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build to dist/
npm run deploy     # build + deploy to Cloudflare (needs `npx wrangler login`)
```

## Structure

```
src/content.ts               all site text and project data
src/App.tsx                  page layout and sections
src/components/ProjectArt.tsx  CSS/SVG illustrations for each project card
src/components/T.tsx         renders text, outlining drafts in dev
src/styles.css               theme (dark and light follow the OS setting)
```

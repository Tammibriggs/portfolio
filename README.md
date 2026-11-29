# Taminoturoko Briggs: portfolio

The source of https://tammibriggs.netlify.app/, built with React and React Router. Every page is pre-rendered to static HTML when the site is built, so it shows before any JavaScript loads and each page has its own title and link preview.

## Run it

Requires Node.js 22 or newer.

```bash
npm install
npm run dev      # development server with live reload (npm start does the same)
npm run build    # builds the site into build/client
```

Netlify runs `npm run build` and publishes `build/client` (see `netlify.toml`). After the build, `scripts/postbuild.js` renames each page's file (`blog/index.html` becomes `blog.html`), so that Netlify serves it at `/blog` instead of redirecting to `/blog/`.

## Where things live

| Path | What it is |
|---|---|
| `src/routes.js` | Each page's address and the file that renders it |
| `react-router.config.js` | The pages to pre-render. Add a new page's address here too |
| `src/root.jsx` | The HTML document, theme handling, header and footer around every page |
| `src/pages/` | One file per page. Each exports `meta` for its title and link preview |
| `src/data/articles.json` | Every article. The home page shows the five newest; `"featured": true` marks the three at the top of the Articles page |
| `src/data/docs.js` | The documentation projects, with notes on each field |
| `src/case-studies/` | Case-study pages, one `.mdx` file per project, and the structure they must follow |
| `src/data/projects.js` | The software projects |
| `public/assets/` | Images, including article covers and case-study screenshots |
| `public/icon.png`, `public/favicon.ico` | The site's icon |
| `scripts/postbuild.js` | Runs after the build: renames the pages' files |

## Add an article

```bash
python3 scripts/add-article.py URL --tags "react, firebase" --language javascript
```

It reads the title, summary, date and cover image from the page, saves the cover in `public/assets/articles/`, and adds the entry to `src/data/articles.json`. Add `--dry-run` to see the entry without changing anything. It warns if the byline isn't yours, and asks for `--summary` or `--date` when the page doesn't give them.

## Add a case study

A documentation project can have a full case-study page at `/docs/<id>`, where `<id>` is the project's `id` in `src/data/docs.js`.

1. Create `src/case-studies/<id>.mdx`. Copy `maritime.mdx` as a starting point.
2. Fill in the front matter: `title`, `summary`, `role`, `dates`, `audience`, `docTypes` and `tools`.
3. Write the five sections, as `##` headings in this order: The problem, How I worked, What I wrote, Results, What's next. Use `###` inside them.
4. Use `<Screenshots />` for the project's screenshots (with Before/After, if it has them) and `<Deliverables />` for its doc links.
5. Restart `npm run dev`, so the project's card picks up its "Read the case study" link.

The build checks every case study against `src/case-studies/structure.js`, and stops with a message listing anything missing or out of order.

## Settings

`REACT_APP_GOOGLE_ANALYTICS_ID` turns on Google Analytics in production builds. Put it in `.env.local` locally, and in Netlify's environment variables for the live site.

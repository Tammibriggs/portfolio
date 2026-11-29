// Runs after `npm run build`, on the pre-rendered site in build/client:
// - page addresses: blog/index.html becomes blog.html, so that Netlify serves
//   it at /blog instead of redirecting to /blog/
// - 404.html: Netlify serves it for any address that has no page
import { readdirSync, renameSync, rmdirSync } from "node:fs";
import config from "../react-router.config.js";

const OUT = "build/client";

// ─── Page addresses ──────────────────────────────────────────
// React Router builds /blog as blog/index.html, and Netlify redirects /blog to
// /blog/ for a page built that way. The canonical tags and links all say /blog,
// so rename it to blog.html, which Netlify serves at /blog. 404/index.html
// becomes 404.html the same way. The home page stays as it is.
const pageFile = (path) => (path === "/" ? `${OUT}/index.html` : `${OUT}${path}.html`);
const paths = config.prerender.filter((path) => path !== "/");
paths.forEach((path) => renameSync(`${OUT}${path}/index.html`, pageFile(path)));
// Remove the folders this leaves empty
paths
  .filter((path) => readdirSync(`${OUT}${path}`).length === 0)
  .forEach((path) => rmdirSync(`${OUT}${path}`));

console.log(`postbuild: renamed ${paths.length} pages`);

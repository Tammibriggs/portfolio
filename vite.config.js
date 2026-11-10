import mdx from "@mdx-js/rollup";
import { reactRouter } from "@react-router/dev/vite";
import remarkFrontmatter from "remark-frontmatter";
import remarkGfm from "remark-gfm";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";
import { defineConfig } from "vite";
import { caseStudyIds } from "./scripts/case-studies.js";
import remarkCaseStudy from "./scripts/remark-case-study.js";

export default defineConfig({
  plugins: [
    // Case studies (src/case-studies/*.mdx) are compiled to components when the
    // site is built, and checked against src/case-studies/structure.js
    {
      enforce: "pre",
      ...mdx({
        remarkPlugins: [remarkFrontmatter, remarkMdxFrontmatter, remarkGfm, remarkCaseStudy],
      }),
    },
    reactRouter(),
  ],
  // Which projects have a case-study page, so cards can link to it without
  // loading the case studies. Restart the dev server after adding a file.
  define: {
    __CASE_STUDY_IDS__: JSON.stringify(caseStudyIds()),
  },
  // Only variables with these prefixes reach the browser. REACT_APP_GOOGLE_
  // keeps the analytics ID's existing name (REACT_APP_GOOGLE_ANALYTICS_ID),
  // so the setting on Netlify doesn't need renaming.
  envPrefix: ["VITE_", "REACT_APP_GOOGLE_"],
  // Prepare these packages when the dev server starts. Otherwise Vite finds
  // them during the first page load, rebuilds, and reloads the page halfway
  // through, which can leave it unstyled until you refresh.
  optimizeDeps: {
    include: ["react-ga4"],
  },
});

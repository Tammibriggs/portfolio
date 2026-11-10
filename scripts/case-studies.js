// Lists the case studies: the .mdx files in src/case-studies/. A file's name is
// its project's id in src/data/docs.js and its address: maritime.mdx is
// /docs/maritime. Used by vite.config.js and react-router.config.js.
import { readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

const DIR = fileURLToPath(new URL("../src/case-studies/", import.meta.url));

export function caseStudyIds() {
  return readdirSync(DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.slice(0, -".mdx".length))
    .sort();
}

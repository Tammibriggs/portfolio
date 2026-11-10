// The shape every case study follows. The build checks each .mdx file in this
// folder against it (scripts/remark-case-study.js), and the case-study page
// (src/pages/CaseStudy.jsx) uses it for the facts strip and "On this page".

// The front matter at the top of each file, in the order the facts strip shows them.
// `title` and `summary` are required too; they head the page.
export const FACTS = [
  { key: "role", label: "Role" },
  { key: "dates", label: "When" },
  { key: "audience", label: "Audience" },
  { key: "docTypes", label: "Doc types", list: true },
  { key: "tools", label: "Tools", list: true },
];

export const REQUIRED_FRONT_MATTER = ["title", "summary", ...FACTS.map((fact) => fact.key)];

// The ## sections, exactly and in this order. Use ### for anything inside them.
export const SECTIONS = ["The problem", "How I worked", "What I wrote", "Results", "What's next"];

// "What's next" -> "whats-next", for heading ids and links
export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

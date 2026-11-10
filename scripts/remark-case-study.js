// Checks each case study while it's compiled, so every one keeps the same
// shape. A problem stops the build (or shows in the dev server's error
// overlay) with a message saying what to fix.
import { parse } from "yaml";
import { REQUIRED_FRONT_MATTER, SECTIONS } from "../src/case-studies/structure.js";
import { docsProjects } from "../src/data/docs.js";

function text(node) {
  if (node.value) return node.value;
  return (node.children || []).map(text).join("");
}

export default function remarkCaseStudy() {
  return (tree, file) => {
    const match = /[\\/]case-studies[\\/]([^\\/]+)\.mdx$/.exec(file.path || "");
    if (!match) return;
    const id = match[1];
    // Collect every problem, so one build lists them all
    const problems = [];

    if (!docsProjects.some((project) => project.id === id)) {
      problems.push(
        `No project with id "${id}" in src/data/docs.js. Name the file after the project's id.`
      );
    }

    const yamlNode = tree.children.find((node) => node.type === "yaml");
    const frontMatter = yamlNode ? parse(yamlNode.value) || {} : {};
    const missing = REQUIRED_FRONT_MATTER.filter(
      (key) => frontMatter[key] === undefined || frontMatter[key] === ""
    );
    if (missing.length) {
      problems.push(`Front matter is missing: ${missing.join(", ")}.`);
    }

    const sections = tree.children
      .filter((node) => node.type === "heading" && node.depth === 2)
      .map((node) => text(node).replace(/’/g, "'").trim());
    if (sections.join("|") !== SECTIONS.join("|")) {
      problems.push(
        `The ## sections must be exactly, in this order: ${SECTIONS.join(", ")}. ` +
          `Found: ${sections.join(", ") || "none"}. Use ### for anything inside a section.`
      );
    }

    if (problems.length) {
      file.fail(`Case study ${id}.mdx needs fixing:\n- ${problems.join("\n- ")}`);
    }
  };
}

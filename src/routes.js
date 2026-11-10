import { index, route } from "@react-router/dev/routes";
import { caseStudyIds } from "../scripts/case-studies.js";

// Each page's address and the file that renders it. New pages also go in
// the prerender list in react-router.config.js.
export default [
  index("pages/Home.jsx"),
  route("docs", "pages/Docs.jsx"),
  // One page per case study in src/case-studies/. Exact addresses, not
  // "docs/:id", so an unknown /docs/<id> reaches the 404 page below
  ...caseStudyIds().map((id) =>
    route(`docs/${id}`, "pages/CaseStudy.jsx", { id: `case-study-${id}` })
  ),
  route("blog", "pages/Articles.jsx"),
  route("contact", "pages/Contact.jsx"),
  // Any other address; built as 404.html, which Netlify serves for unknown paths
  route("*", "pages/NotFound.jsx"),
];

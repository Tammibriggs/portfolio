// Documentation case studies, in display order.
//
// The Docs page (/docs) shows every project. The home page shows the first
// two marked `featured: true` (topped up with unfeatured ones if fewer are
// featured) and links to the Docs page when there are more.
//
// To add a project, add an entry with these fields:
//   id           unique slug; also the anchor for /docs#<id>
//   name, kind   title, and a short label such as "Independent project"
//   featured     true to show it on the home page
//   summary      one or two sentences: what it is and what you did
//   problem, work, result
//                one short paragraph each, with numbers where you have them
//   image        the screenshot for wide screens (1000px and up): a 1000×625
//                area of the page captured at 2× (2000×1250), saved as
//                lossless WebP in public/assets/. Keep the area about 1000px
//                wide so its text shows near full size
//   imageMobile  optional, but recommended: the screenshot for narrower
//                screens, a 390×520 area of the page at a phone width captured
//                at 3× (1170×1560). Without it, those screens zoom into the
//                top left of `image`
//   imageAlt     what the screenshot shows
//   caption      optional: one line under the screenshot
//   url          the live docs; also the screenshot's link
//   before       optional: the docs as they were, shown on a "Before" tab
//                { image, imageMobile, imageAlt, caption, url }. Show the
//                same page or operation as `image`, captured at the same
//                size, so the two tabs compare like with like.
//   deliverables 2–4 docs to read: { type, description, link }
//   tools        short tool names, shown as tags
//   sourceLink   the repository
//   badge        optional: an award, shown in gold under `kind`, with a gold
//                border on the card (like a winning tool card)
//   badgeLink    optional: where the award was announced
//
// For a full case-study page at /docs/<id>, add src/case-studies/<id>.mdx
// (see maritime.mdx and structure.js). The project's card then links to it.
//
// Every number here comes from the project's own files: keep them in sync
// when a project changes.
export const docsProjects = [
  {
    id: "typesense",
    featured: true,
    name: "Typesense stemming dictionary docs",
    kind: "Open-source contribution · Merged",
    summary:
      "A merged pull request to Typesense's API docs. It documents deleting a stemming dictionary, which the docs left out, and fixes the import's sample response, which showed what a different endpoint returns.",
    // Source: the pull request's description (typesense-website#535), which
    // links typesense/typesense#2585
    problem:
      "Typesense's stemming page didn't say how to delete a dictionary, although the endpoint had existed since version 29.0. In issue typesense#2585, a maintainer replied that it should be documented. The page's import example also showed the wrong response, and its retrieve example showed none.",
    // Source: my notes on who did what; the pull request's "How I checked"
    work:
      "I used Claude Code to initially test the endpoints, read Typesense's source code and draft the changes. I then ran every stemming dictionary command on the page myself against Typesense 30.2 in Docker, and revised the page's note.",
    // Source: the pull request, merged on 2026-12-10 by jasonbosco, and his
    // commits on master that reword it (f4434b6 and 0413a43)
    result:
      "Typesense's co-founder merged it on 10 December 2026 and tightened the wording. The 30.2 page now covers deleting a dictionary, and its dictionary examples show the responses the API returns.",
    image: "/assets/typesense-after.webp",
    imageMobile: "/assets/typesense-after-mobile.webp",
    imageAlt:
      "The Delete a Dictionary section of Typesense's 30.2 stemming page: a curl request that deletes a dictionary, its sample response, and a note about deleting a dictionary that a field still uses",
    caption:
      "Typesense's 30.2 stemming page: the Delete a Dictionary section my pull request added.",
    url: "https://typesense.org/docs/30.2/api/stemming.html#delete-a-dictionary",
    deliverables: [
      {
        type: "Docs page",
        description: "The 30.2 stemming page, with the new Delete a Dictionary section",
        link: "https://typesense.org/docs/30.2/api/stemming.html#delete-a-dictionary",
      },
      {
        type: "Pull request",
        description: "typesense-website#535: what changed and how I checked it",
        link: "https://github.com/typesense/typesense-website/pull/535",
      },
      {
        type: "Issue",
        description: "typesense#2585, where a maintainer said deleting a dictionary should be documented",
        link: "https://github.com/typesense/typesense/issues/2585",
      },
    ],
    tools: ["Markdown", "Docker", "curl"],
    sourceLink:
      "https://github.com/typesense/typesense-website/blob/master/docs-site/content/30.2/api/stemming.md",
  },
  {
    id: "weconect",
    featured: true,
    name: "weConect API docs",
    kind: "Practice project",
    summary:
      "The API docs for weConect, a small social app of mine: an OpenAPI reference written from real responses, a quickstart and two how-to guides. Every pull request checks them against the API.",
    // Source: the case study's "The problem"; the readers are from PROCESS.md
    // in the weConect repo, entry of 2026-11-20, "Who the docs are for"
    problem:
      "Developers who automate their own weConect account need a reference that matches what the API returns, and examples that run. The hard part is keeping both accurate as the API changes. A reference written once goes out of date, and a broken example stays broken until a developer runs it.",
    // Source: PROCESS.md in the weConect repo, Key numbers (189 test cases)
    // and each entry's "Who did what"
    work:
      "I used Claude Code to test the API with 189 cases, write an OpenAPI 3.1 spec from the captured responses, build the docs site, and set up CI that tests the docs on every pull request. I made the decisions, reviewed its work, and checked the docs against the API by hand.",
    // Source: PROCESS.md in the weConect repo, Key numbers (29 findings, from
    // TESTING.md; the docs test, npm run test:docs on 2026-12-08: 13 code
    // blocks, with the 4 setup blocks skipped), and TESTING.md, finding 1 (fixed)
    result:
      "Testing found 29 problems in the API, including a search that returned every user's encrypted password, which is now fixed. On every pull request, CI runs 13 code blocks from the quickstart and guides against the API, and all of them pass.",
    image: "/assets/weconect.webp",
    imageMobile: "/assets/weconect-mobile.webp",
    imageAlt:
      "The Check that your key works step of the weConect quickstart: a curl command that gets the current user, and the JSON response it returns",
    caption:
      "The quickstart. On every pull request, CI runs its curl commands against the API and checks the responses.",
    url: "https://we-conect-docs.netlify.app/",
    deliverables: [
      {
        type: "API reference",
        description: "10 public endpoints, with response examples from real responses",
        link: "https://we-conect-docs.netlify.app/reference/weconect-api",
      },
      {
        type: "Quickstart",
        description: "Run the API, then use curl to check your key, create a post and see it on your timeline. Tested on every pull request",
        link: "https://we-conect-docs.netlify.app/quickstart",
      },
      {
        type: "How-to guides",
        description: "Two JavaScript guides, each tested on every pull request",
        link: "https://we-conect-docs.netlify.app/guides/find-people-and-follow-them",
      },
      {
        type: "Style guide",
        description: "The docs' writing rules, with Vale checking part of them",
        link: "https://github.com/Tammibriggs/weconect-docs-lab/blob/main/STYLE_GUIDE.md",
      },
    ],
    tools: ["OpenAPI 3.1", "Docusaurus", "Doc Detective", "Vale", "GitHub Actions"],
    sourceLink: "https://github.com/Tammibriggs/weconect-docs-lab",
  },
  {
    id: "maritime",
    featured: false,
    name: "Maritime API reference",
    kind: "Independent project · Unofficial",
    summary:
      "An OpenAPI reference for 18 operations of the Maritime REST API, with a quickstart and a gap analysis of Maritime's own docs. Every operation was checked against live API calls.",
    // Source: GAP_ANALYSIS.md, the docs page column of the summary table
    // (11 of 18 with no response example; errors mentioned only for move,
    // file delete and webhook invoke)
    problem:
      "In October 2026, Maritime documented its API on one hand-written page. Most endpoints had no response example or schema, and only 3 of the 18 I covered mentioned any errors. To learn what an endpoint returned or how it failed, a developer had to call it and see.",
    // Source: "How I worked" in src/case-studies/maritime.mdx
    work:
      "I used AI tools to run the live tests and draft an OpenAPI 3.0.3 spec and a three-step quickstart, with examples taken from real responses. I reran about 100 of the tests by hand in Postman and reviewed the docs. Each operation has an x-verification block that records what live tests confirmed and what's still unverified.",
    // Source: GAP_ANALYSIS.md, the contradictions table: its auth and wake-limit
    // rows. Its webhook-token and file-example rows are left out, because the
    // docs had already said tokens weren't required yet and not to hardcode the
    // volume root.
    result:
      "Live testing found two places where Maritime's docs were wrong. For example, the Limits page said a request without an API key returned 401. It returned 403.",
    image: "/assets/maritime-after.webp",
    imageMobile: "/assets/maritime-after-mobile.webp",
    imageAlt:
      "The Create a directory operation in the Maritime API reference: a description, the path parameter, the request body, the response codes, and a curl example with its response",
    caption:
      "My reference: the same operation, with a request body, examples and 7 response codes.",
    url: "https://maritime-unofficial-docs.netlify.app/",
    before: {
      image: "/assets/maritime-before.webp",
      imageMobile: "/assets/maritime-before-mobile.webp",
      imageAlt:
        "Maritime's API page listing the file endpoints. The line for creating a folder, POST /api/agents/{agent_id}/files/mkdir, is outlined: it has no description, parameters or examples",
      caption: "Maritime's API page: the full entry for creating a folder.",
      url: "https://maritime.sh/docs/api",
    },
    deliverables: [
      {
        type: "API reference",
        description: "18 operations, each with notes on what live tests confirmed",
        link: "https://maritime-unofficial-docs.netlify.app/",
      },
      {
        type: "Quickstart",
        description: "From an empty environment to a working AI agent in three steps",
        link: "https://maritime-unofficial-docs.netlify.app/quickstart",
      },
      {
        type: "Gap analysis",
        description: "What Maritime's docs leave out, by operation and severity",
        link: "https://github.com/Tammibriggs/maritime-unofficial-openapi-spec/blob/main/GAP_ANALYSIS.md",
      },
      {
        type: "Test log",
        description: "Every live test, grouped by endpoint, and what's untested",
        link: "https://github.com/Tammibriggs/maritime-unofficial-openapi-spec/blob/main/TESTING.md",
      },
    ],
    tools: ["OpenAPI 3.0.3", "Scalar", "Redocly CLI", "Postman", "Python"],
    sourceLink: "https://github.com/Tammibriggs/maritime-unofficial-openapi-spec",
  },
];

// The projects the home page shows: featured ones first, then the rest
export function getHomeDocsProjects(limit = 2) {
  const featured = docsProjects.filter((project) => project.featured);
  const others = docsProjects.filter((project) => !project.featured);
  return [...featured, ...others].slice(0, limit);
}

// Smaller docs-related work: tools I built, shown as cards on the home and
// Docs pages. Fields: name, badge (a label or an award), description, links,
// and optionally image or video. For an award, set `highlight: true` for the
// gold border, and `badgeLink` to where the award was announced.
export const docsTooling = [
  {
    name: "DocScout",
    badge: "Winner · Hacktoberfest 2026 Challenge: Best Use of MongoDB Atlas",
    badgeLink:
      "https://dev.to/devteam/congrats-to-the-hacktoberfest-open-source-ai-challenge-week-2-side-hustle-winners-2i33",
    highlight: true,
    // Source: Tom Johnson's course, "Activity: Find an open-source project"
    // (idratherbewriting.com/learnapidoc/docapis_find_open_source_project.html, 9 Nov 2026)
    description:
      "Finds open-source projects whose API docs have gaps a writer can fix. Tom Johnson's Documenting APIs course recommends it to readers looking for a project to contribute to.",
    image: "/assets/docscout.webp",
    links: [
      { label: "Visit the website", href: "https://docscout-web.onrender.com/" },
      { label: "Source on GitHub", href: "https://github.com/Tammibriggs/doc-scout" },
    ],
  },
  {
    name: "FluentDocs",
    badge: "Docs-as-code tool",
    description:
      "Keeps docs accurate as code changes. A diff editor lets you accept, discard or edit each AI-suggested update.",
    image: "/assets/fluentdocs.webp",
    video:
      "https://www.dropbox.com/scl/fi/z4egzyq8ngt7y4nbvnbxd/fluentdocs-short.mp4?rlkey=odizdtnm6zd84lepdaa46eml9&st=escv8aqa&dl=1",
    links: [{ label: "Source on GitHub", href: "https://github.com/Tammibriggs/fluentdocs" }],
  },
  {
    name: "AutoDoc",
    badge: "Winner · Algolia MCP Server Challenge",
    highlight: true,
    description:
      "An AI agent that reads recent commits, finds the docs pages they affect, and suggests updates, so the docs don't fall behind the code.",
    links: [
      {
        label: "Read the write-up",
        href: "https://dev.to/tammibriggs/automate-doc-maintenance-detect-and-update-outdated-docs-using-algolia-mcp-server-n8n-and-llm-5bf7",
      },
    ],
  },
];

// Where my articles are published, from the article links in the CMS.
export const publications = [
  "LogRocket",
  "CSS-Tricks",
  "SitePoint",
  "Strapi",
  "Webiny",
  "ButterCMS",
  "CoderPad",
];

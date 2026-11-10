import { Link, useLocation } from "react-router";
import "../styles/caseStudyPage.css";
import ProjectScreenshots from "../components/ProjectScreenshots";
import DocDeliverables from "../components/DocDeliverables";
import NotFound, { meta as notFoundMeta } from "./NotFound";
import { docsProjects } from "../data/docs";
import { FACTS, SECTIONS, slugify } from "../case-studies/structure";
import { pageMeta } from "../utils/meta";

// Every case study, compiled from src/case-studies/*.mdx when the site is
// built. There are few enough to load together; switch to a lazy
// import.meta.glob if that changes.
const modules = import.meta.glob("../case-studies/*.mdx", { eager: true });
const studies = Object.fromEntries(
  Object.entries(modules).map(([path, module]) => [path.match(/([^/]+)\.mdx$/)[1], module])
);

// "/docs/maritime" -> "maritime"
const idFrom = (pathname) => pathname.split("/").filter(Boolean)[1];

export const meta = ({ location }) => {
  const id = idFrom(location.pathname);
  const study = studies[id];
  // An unknown id gets Netlify's 404.html, so use exactly the same tags as
  // that page or the browser's copy won't match it
  if (!study) return notFoundMeta();
  return pageMeta({
    title: `${study.frontmatter.title} | Taminoturoko Briggs`,
    description: study.frontmatter.summary,
    path: `/docs/${id}`,
  });
};

function textOf(children) {
  if (typeof children === "string") return children;
  if (Array.isArray(children)) return children.map(textOf).join("");
  return children?.props ? textOf(children.props.children) : "";
}

function CaseStudy() {
  const id = idFrom(useLocation().pathname);
  const study = studies[id];
  const project = docsProjects.find((item) => item.id === id);
  if (!study || !project) return <NotFound />;

  const { default: Content, frontmatter } = study;

  // What the case study's MDX can use: headings get ids for "On this page",
  // tables scroll on small screens, and <Screenshots /> and <Deliverables />
  // show this project's screenshots and doc links from src/data/docs.js
  const components = {
    h2: ({ children }) => <h2 id={slugify(textOf(children))}>{children}</h2>,
    table: (props) => (
      <div className="csTable">
        <table {...props} />
      </div>
    ),
    Screenshots: () => (
      <figure className="csFigure">
        <ProjectScreenshots project={project} />
      </figure>
    ),
    Deliverables: () => (
      <div className="csFigure">
        <DocDeliverables project={project} />
      </div>
    ),
  };

  return (
    <article className="csPage wrapper">
      <Link to="/docs" className="csPage__back">
        ← All docs projects
      </Link>

      <header className="csPage__header">
        <span className="csPage__kind">{project.kind}</span>
        <h1>{frontmatter.title}</h1>
        <p className="csPage__summary">{frontmatter.summary}</p>

        <dl className="csPage__facts">
          {FACTS.map(({ key, label, list }) => (
            <div key={key}>
              <dt>{label}</dt>
              <dd>
                {list ? (
                  <span className="csPage__chips">
                    {frontmatter[key].map((item) => (
                      <span key={item} className="chip">
                        {item}
                      </span>
                    ))}
                  </span>
                ) : (
                  frontmatter[key]
                )}
              </dd>
            </div>
          ))}
        </dl>

        <nav className="csPage__toc" aria-label="On this page">
          <span className="csPage__tocLabel">On this page</span>
          <ul>
            {SECTIONS.map((section) => (
              <li key={section}>
                <a href={`#${slugify(section)}`}>{section}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <div className="csPage__body">
        <Content components={components} />
      </div>

      <footer className="csPage__footer">
        <a className="link-arrow" href={project.url} target="_blank" rel="noreferrer">
          Open the docs
        </a>
        <a className="link-arrow" href={project.sourceLink} target="_blank" rel="noreferrer">
          Source on GitHub
        </a>
        <Link className="link-arrow" to="/docs">
          All docs projects
        </Link>
      </footer>
    </article>
  );
}

export default CaseStudy;

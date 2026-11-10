import { Link } from "react-router";
import "../styles/docs.css";
import ProjectScreenshots from "./ProjectScreenshots";
import DocDeliverables from "./DocDeliverables";
import { hasCaseStudy } from "../utils/caseStudies";

// A documentation project's card, on the home and Docs pages
function DocCaseStudy({ project }) {
  const titleId = `${project.id}-title`;

  return (
    <article
      className={`caseStudy ${project.badge ? "caseStudy--highlight" : ""}`}
      id={project.id}
      aria-labelledby={titleId}
    >
      <div className="caseStudy__top">
        <div className="caseStudy__intro">
          <span className="caseStudy__kind">{project.kind}</span>
          {project.badge &&
            (project.badgeLink ? (
              <a className="caseStudy__badge" href={project.badgeLink} target="_blank" rel="noreferrer">
                {project.badge}
              </a>
            ) : (
              <span className="caseStudy__badge">{project.badge}</span>
            ))}
          <h3 id={titleId}>{project.name}</h3>
          <p className="caseStudy__summary">{project.summary}</p>
          {hasCaseStudy(project.id) && (
            <Link to={`/docs/${project.id}`} className="link-arrow caseStudy__more">
              Read the case study
            </Link>
          )}
        </div>

        <ProjectScreenshots project={project} />
      </div>

      <dl className="caseStudy__facts">
        <div>
          <dt>Problem</dt>
          <dd>{project.problem}</dd>
        </div>
        <div>
          <dt>What I did</dt>
          <dd>{project.work}</dd>
        </div>
        <div>
          <dt>Result</dt>
          <dd>{project.result}</dd>
        </div>
      </dl>

      <DocDeliverables project={project} />

      <div className="caseStudy__footer">
        <div className="caseStudy__tools">
          {project.tools.map((tool) => (
            <span key={tool} className="chip">
              {tool}
            </span>
          ))}
        </div>
        <a
          className="link-arrow"
          href={project.sourceLink}
          target="_blank"
          rel="noreferrer"
        >
          Source on GitHub
        </a>
      </div>
    </article>
  );
}

export default DocCaseStudy;

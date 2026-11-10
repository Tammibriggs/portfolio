import "../styles/docs.css";

// A project's "Read the docs" links, from `deliverables` in src/data/docs.js.
// Used on the project's card and on its case-study page.
function DocDeliverables({ project }) {
  return (
    <div className="caseStudy__deliverables">
      <h4>Read the docs</h4>
      <ul>
        {project.deliverables.map((item) => (
          <li key={item.type}>
            <a href={item.link} target="_blank" rel="noreferrer">
              <span className="deliverable__type">
                {item.type}
                <span className="deliverable__arrow" aria-hidden="true">
                  ↗
                </span>
              </span>
              <span className="deliverable__desc">{item.description}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DocDeliverables;

import "../styles/intro.css";
import { publications } from "../data/docs";

function HomeIntro() {
  return (
    <section className="intro wrapper">
      <div className="intro__grid">
        <div className="intro__text">
          <span className="intro__greeting">👋🏾 Hi, I’m Taminoturoko Briggs</span>
          <h1>API docs that stay accurate with every release</h1>
          <p className="intro__lead">
            I write API and developer docs, and build what keeps them accurate:
            CI checks and tests against the real API. As a former fullstack
            developer, I can read and understand source code and write code
            examples that work. I also write technical articles about APIs and
            developer tools.
          </p>
          <div className="intro__actions">
            <a href="#docs" className="btn btn--primary">
              See my docs work
            </a>
            <a href="#articles" className="btn btn--secondary">
              Read my articles
            </a>
          </div>
        </div>

        <div className="intro__photo">
          {/* The 2x file is profile-pic.webp upscaled with an AI model
              (Swin2SR), for sharp screens; the original isn't available */}
          <img
            src="/assets/profile-pic.webp"
            srcSet="/assets/profile-pic.webp 1x, /assets/profile-pic-2x.webp 2x"
            alt="Taminoturoko Briggs"
          />
        </div>
      </div>

      <div className="intro__published">
        <span className="intro__publishedLabel">Articles published in</span>
        <ul>
          {publications.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default HomeIntro;

import { useState } from "react";
import "../styles/docs.css";
import ScreenshotViewer from "./ScreenshotViewer";

function hostname(url) {
  try {
    return new URL(url).hostname;
  } catch (e) {
    return url;
  }
}

// Below this width the frame shows the phone-sized screenshot, if there is one
const NARROW = "(max-width: 899px)";

// Load the other tab's image before it's shown, so switching doesn't flash.
// The viewer always shows the wide image.
function preload(shot, wide = false) {
  const narrow = !wide && window.matchMedia?.(NARROW).matches;
  const img = new Image();
  img.src = narrow && shot.imageMobile ? shot.imageMobile : shot.image;
}

function ShotToggle({ before, showBefore, setShowBefore, wide }) {
  return (
    <div className="shotToggle" role="group" aria-label="Screenshot">
      <button
        type="button"
        aria-pressed={showBefore}
        onClick={() => setShowBefore(true)}
        onPointerEnter={() => preload(before, wide)}
        onFocus={() => preload(before, wide)}
      >
        Before
      </button>
      <button
        type="button"
        aria-pressed={!showBefore}
        onClick={() => setShowBefore(false)}
      >
        After
      </button>
    </div>
  );
}

const ExpandIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
  </svg>
);

// A project's screenshot in a browser frame, with Before/After tabs when the
// project has a "before" shot, and a full-size viewer. Used on the project's
// card and on its case-study page.
function ProjectScreenshots({ project }) {
  const [showBefore, setShowBefore] = useState(false);
  const [viewerOpen, setViewerOpen] = useState(false);
  const before = project.before;

  const shot = showBefore
    ? { ...before, label: "Open the original docs in a new tab" }
    : {
        image: project.image,
        imageMobile: project.imageMobile,
        imageAlt: project.imageAlt,
        caption: project.caption,
        url: project.url,
        label: `Open ${project.name} in a new tab`,
      };

  const toggleProps = { before, showBefore, setShowBefore };

  return (
    <div className="caseStudy__media">
      {before && <ShotToggle {...toggleProps} />}

      <div className="browserFrame">
        <div className="browserFrame__bar">
          <span className="browserFrame__dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <a
            className="browserFrame__url"
            href={shot.url}
            target="_blank"
            rel="noreferrer"
            aria-label={shot.label}
          >
            <span>{hostname(shot.url)}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
        <button
          type="button"
          className="browserFrame__expand"
          onClick={() => {
            preload(shot, true);
            setViewerOpen(true);
          }}
          aria-label={`Expand screenshot: ${shot.imageAlt}`}
        >
          {/* key: a new element per tab, so the browser picks the
              source again when the tab changes */}
          <picture key={shot.image}>
            {shot.imageMobile && <source media={NARROW} srcSet={shot.imageMobile} />}
            <img src={shot.image} alt="" loading="lazy" decoding="async" />
          </picture>
          <span className="browserFrame__hint" aria-hidden="true">
            <ExpandIcon />
            Expand
          </span>
        </button>
      </div>

      {shot.caption && (
        <p className="caseStudy__caption" aria-live="polite">
          {shot.caption}
        </p>
      )}

      <ScreenshotViewer
        open={viewerOpen}
        onClose={() => setViewerOpen(false)}
        title={project.name}
        shot={shot}
        linkText={`Open ${hostname(shot.url)}`}
        toggle={before && <ShotToggle {...toggleProps} wide />}
      />
    </div>
  );
}

export default ProjectScreenshots;

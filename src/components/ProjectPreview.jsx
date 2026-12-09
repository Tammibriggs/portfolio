import { useEffect, useRef, useState } from "react";
import "../styles/projectPreview.css";

// A site's first load can take several seconds, because the browser has to
// download its scripts and images; a second load comes from the browser's
// cache. So the preview never gives up on a slow load. After SLOW_AFTER_MS it
// says the first load takes longer, and after STALLED_AFTER_MS it also shows
// the screenshot and a direct link. The iframe keeps loading underneath and
// replaces either message as soon as it's ready.
const SLOW_AFTER_MS = 4000;
const STALLED_AFTER_MS = 15000;

function ProjectPreview({ project, onClose }) {
    const [iframeLoaded, setIframeLoaded] = useState(false);
    // "loading", then "slow", then "stalled", while the iframe hasn't loaded
    const [wait, setWait] = useState("loading");
    const sheetRef = useRef(null);
    const dragStartY = useRef(null);
    const dragCurrentY = useRef(0);

    useEffect(() => {
        if (iframeLoaded) return;
        const slow = setTimeout(() => setWait("slow"), SLOW_AFTER_MS);
        const stalled = setTimeout(() => setWait("stalled"), STALLED_AFTER_MS);
        return () => {
            clearTimeout(slow);
            clearTimeout(stalled);
        };
    }, [iframeLoaded]);

    // Dismiss on Escape
    useEffect(() => {
        function handleKey(e) {
            if (e.key === "Escape") onClose();
        }
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, [onClose]);

    // Swipe-to-dismiss (touch), only meaningfully active on the mobile sheet
    function handleTouchStart(e) {
        dragStartY.current = e.touches[0].clientY;
    }

    function handleTouchMove(e) {
        if (dragStartY.current === null) return;
        const delta = e.touches[0].clientY - dragStartY.current;
        if (delta > 0) {
            dragCurrentY.current = delta;
            if (sheetRef.current) {
                sheetRef.current.style.transform = `translateY(${delta}px)`;
            }
        }
    }

    function handleTouchEnd() {
        if (dragCurrentY.current > 120) {
            onClose();
        } else if (sheetRef.current) {
            sheetRef.current.style.transform = "";
        }
        dragStartY.current = null;
        dragCurrentY.current = 0;
    }

    return (
        <div className="preview__backdrop" onClick={onClose}>
            <div
                className="preview__sheet"
                ref={sheetRef}
                onClick={(e) => e.stopPropagation()}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
            >
                <div className="preview__handle" onClick={onClose}></div>

                <div className="preview__header">
                    <h3>{project.name}</h3>
                    <div className="preview__headerActions">
                        <a
                            href={project.projectLink}
                            target="_blank"
                            rel="noreferrer"
                            className="preview__openNew"
                        >
                            Open in new tab
                        </a>
                        <button
                            className="preview__close"
                            onClick={onClose}
                            aria-label="Close preview"
                        >
                            ✕
                        </button>
                    </div>
                </div>

                <div className="preview__frameWrap">
                    <iframe
                        title={project.name}
                        src={project.projectLink}
                        className="preview__iframe"
                        onLoad={() => setIframeLoaded(true)}
                        style={{ opacity: iframeLoaded ? 1 : 0 }}
                    />

                    {!iframeLoaded && wait !== "stalled" && (
                        <div className="preview__loading" role="status">
                            <p>Loading preview…</p>
                            {wait === "slow" && (
                                <p className="preview__loadingHint">
                                    This can take a few seconds the first time.
                                </p>
                            )}
                        </div>
                    )}

                    {!iframeLoaded && wait === "stalled" && (
                        <div className="preview__fallback">
                            {project.image && (
                                <img
                                    src={project.image}
                                    alt={project.name}
                                    className="preview__fallbackImage"
                                />
                            )}
                            <p>
                                The preview is taking longer than usual. It will
                                appear here once it loads.
                            </p>
                            <a
                                href={project.projectLink}
                                target="_blank"
                                rel="noreferrer"
                                className="preview__fallbackLink"
                            >
                                Open {project.name} directly →
                            </a>
                        </div>
                    )}
                </div>
            </div >
        </div >
    );
}

export default ProjectPreview;
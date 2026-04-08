import { useEffect, useRef, useState, type CSSProperties } from "react";

const sections = [
  { id: "projects", label: "Projects" },
  { id: "edge", label: "Edge" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

const segmentAngle = 180 / sections.length;

export function RetroBackdrop() {
  const shellRef = useRef<HTMLElement | null>(null);
  const rotationRef = useRef(0);
  const targetRotationRef = useRef(0);
  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const shell = shellRef.current;
    if (!shell) return;

    let rafId = 0;
    let sectionOffsets: number[] = [];

    const measureSections = () => {
      sectionOffsets = sections
        .map((section) => document.getElementById(section.id))
        .filter((node): node is HTMLElement => Boolean(node))
        .map((node) => node.getBoundingClientRect().top + window.scrollY);
    };

    const recompute = () => {
      const anchor = window.scrollY + window.innerHeight * 0.42;

      if (!sectionOffsets.length) {
        measureSections();
      }

      if (!sectionOffsets.length) {
        return;
      }

      let progress = 0;
      let nextIndex = sectionOffsets.length - 1;

      if (anchor <= sectionOffsets[0]) {
        progress = 0;
        nextIndex = 0;
      } else if (anchor >= sectionOffsets[sectionOffsets.length - 1]) {
        progress = sections.length - 1;
        nextIndex = sections.length - 1;
      } else {
        for (let i = 0; i < sectionOffsets.length - 1; i += 1) {
          const start = sectionOffsets[i];
          const end = sectionOffsets[i + 1];
          if (anchor >= start && anchor < end) {
            const span = Math.max(1, end - start);
            const t = (anchor - start) / span;
            progress = i + t;
            nextIndex = t > 0.5 ? i + 1 : i;
            break;
          }
        }
      }

      targetRotationRef.current = -progress * segmentAngle;

      if (activeIndexRef.current !== nextIndex) {
        activeIndexRef.current = nextIndex;
        setActiveIndex(nextIndex);
      }
    };

    const tick = () => {
      recompute();

      rotationRef.current += (targetRotationRef.current - rotationRef.current) * 0.08;
      shell.style.setProperty("--dial-rotation", `${rotationRef.current}deg`);

      rafId = window.requestAnimationFrame(tick);
    };

    measureSections();
    recompute();
    window.addEventListener("scroll", recompute, { passive: true });
    window.addEventListener("resize", measureSections);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("scroll", recompute);
      window.removeEventListener("resize", measureSections);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const shellStyle = {
    "--segment-angle": `${segmentAngle}deg`,
  } as CSSProperties;

  return (
    <aside ref={shellRef} className="retro-dial" style={shellStyle} aria-hidden="true">
      <div className="retro-dial__panel">
        <div className="retro-dial__surface" />
        <div className="retro-dial__inner-ring" />
        <div className="retro-dial__core" />
      </div>

      <div className="retro-dial__labels">
        {sections.map((section, index) => {
          const angle = 112.5 + index * segmentAngle;
          return (
            <div
              key={section.id}
              className={`retro-dial__label ${activeIndex === index ? "is-active" : ""}`}
              style={{ "--label-angle": `${angle}deg` } as CSSProperties}
            >
              <span>{section.label}</span>
            </div>
          );
        })}
      </div>
    </aside>
  );
}

"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { resumeSections, type ResumeEntry } from "@/data/resume";
import { projects } from "@/data/projects";
import { information, pdfHref } from "@/lib/site";
import { getActiveResumeEntry, shouldExploreResume } from "@/lib/resume";
import { getEntrySide, getPreviousPath } from "@/lib/navigation";
import { useSlidingHighlight } from "@/components/ui/useSlidingHighlight";
import ResumeEntryCard from "./ResumeEntryCard";
import ProjectFocus, { type ProjectSelection } from "./ProjectFocus";

export default function InteractiveResume() {
  const stageRef = useRef<HTMLDivElement>(null);
  const overviewRef = useRef<HTMLElement>(null);
  const entriesNavRef = useRef<HTMLElement>(null);
  const initialHashAligned = useRef(false);
  const [enhanced, setEnhanced] = useState<boolean | null>(null);
  const [exploring, setExploring] = useState(false);
  const [activeId, setActiveId] = useState<string | undefined>();
  const [selection, setSelection] = useState<ProjectSelection | null>(null);
  const [entered, setEntered] = useState(false);
  useSlidingHighlight(entriesNavRef, 'a[aria-current="location"]', activeId);
  const closeProject = useCallback(() => setSelection(null), []);
  const exploreProject = (entry: ResumeEntry, trigger: HTMLAnchorElement) => {
    const project = projects.find(project => project.resumeEntryId === entry.id);
    const card = trigger.closest("article");
    if (!project || !card) {
      window.location.assign(trigger.href);
      return;
    }
    setSelection({ entry, project, trigger, source: card.getBoundingClientRect(), scrollX: window.scrollX, scrollY: window.scrollY });
  };

  useEffect(() => {
    const overview = overviewRef.current;
    const stage = stageRef.current;
    if (!overview || !stage || !window.ResizeObserver) {
      setEnhanced(false);
      return;
    }
    const measure = () => {
      const { height } = overview.getBoundingClientRect();
      // The details column starts below the overview, so the centred overview never covers it.
      stage.style.setProperty("--resume-overview-height", `${height}px`);
      setEnhanced(window.innerWidth >= 1024 && height <= window.innerHeight - 48);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(overview);
    window.addEventListener("resize", measure);
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Once the layout is known, the overview slides in from the side of the tab the visitor came from.
  // Runs before paint; the overview's own transition stays off until this entrance has started.
  useLayoutEffect(() => {
    const overview = overviewRef.current;
    if (enhanced === null || entered || !overview) return;
    if (window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      const fromRight = getEntrySide(getPreviousPath(), window.location.pathname) === "right";
      // Wide screens slide a whole column (0 is the left column); narrow screens slide a short way and fade in.
      const start = enhanced
        ? { transform: `translateX(${fromRight ? "calc(100% + 32px)" : "0px"})` }
        : { transform: `translateX(${fromRight ? 48 : -48}px)`, opacity: 0 };
      // With one keyframe the animation ends wherever the CSS puts the overview, even if that changes mid-slide.
      overview.animate([start], { duration: 300, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
    }
    setEntered(true);
  }, [enhanced, entered]);

  useEffect(() => {
    const stage = stageRef.current;
    const overview = overviewRef.current;
    if (!stage || !overview || enhanced === null || selection) return;
    const details = Array.from(stage.querySelectorAll<HTMLElement>("[data-resume-entry]"));
    const firstSection = stage.querySelector<HTMLElement>(".resume-detail-section");
    if (!initialHashAligned.current) {
      details.find(detail => detail.id === window.location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
      initialHashAligned.current = true;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const entries = details.map(detail => {
        const { top, bottom } = detail.getBoundingClientRect();
        return { id: detail.id, top, bottom };
      });
      setActiveId(getActiveResumeEntry(entries, window.innerHeight));
      // Where the overview's bottom edge rests once it sticks, so a tall overview below the fold does not trigger early.
      const stuckTop = parseFloat(getComputedStyle(overview).top) || 0;
      setExploring(Boolean(firstSection && shouldExploreResume(
        firstSection.getBoundingClientRect().top,
        stuckTop + overview.getBoundingClientRect().height,
        window.innerHeight,
      )));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = window.ResizeObserver ? new ResizeObserver(schedule) : undefined;
    observer?.observe(stage);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    update();
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
    };
  }, [enhanced, selection]);

  return (
    <section className="resume-page">
      <header className="resume-header page-intro">
        <h1>The work,<br /><em>and the story behind it.</em></h1>
        <p>Explore my education, experience, and projects. Follow the details as you scroll, or choose an entry to jump in.</p>
        <a className="button resume-open" href={pdfHref} target="_blank" rel="noopener noreferrer">Open PDF <span aria-hidden="true">↗</span></a>
      </header>

      <div ref={stageRef} className={`resume-stage${enhanced ? " is-enhanced" : ""}${exploring ? " is-exploring" : ""}${entered ? " has-entered" : ""}`}>
        <aside ref={overviewRef} className="resume-overview" aria-labelledby="resume-overview-heading">
          <h2 id="resume-overview-heading">{information.name}</h2>
          <p className="resume-overview-caption">At a glance · Select an entry to explore</p>
          <nav ref={entriesNavRef} className="sliding-highlight" aria-label="Resume entries">
            {resumeSections.map(section => (
              <div className="resume-overview-group" key={section.id}>
                <h3>{section.title}</h3>
                <ul>
                  {section.entries.map(entry => (
                    <li key={entry.id}>
                      <a href={`#${entry.id}`} aria-current={activeId === entry.id ? "location" : undefined}>
                        <span className="resume-entry-title">{entry.title}</span>
                        <span className="resume-entry-summary">{entry.summary}{entry.dates && <> · {entry.dates}</>}{entry.duration && <> · {entry.duration}</>}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </aside>

        <div className="resume-details">
          {resumeSections.map(section => (
            <section className="resume-detail-section" key={section.id} aria-labelledby={`section-${section.id}`}>
              <h2 id={`section-${section.id}`}>{section.title}</h2>
              {section.entries.map(entry => (
                <ResumeEntryCard key={entry.id} entry={entry} selected={selection?.entry.id === entry.id} onExplore={exploreProject} />
              ))}
            </section>
          ))}
        </div>
      </div>

      <footer className="resume-download" aria-labelledby="resume-download-heading">
        <p className="resume-eyebrow">Take it with you</p>
        <h2 id="resume-download-heading">The resume, on paper.</h2>
        <p>Keep a copy of my resume.</p>
        <a className="button" href={pdfHref} download>Download PDF <span aria-hidden="true">↓</span></a>
      </footer>
      {selection && <ProjectFocus selection={selection} onClose={closeProject} />}
    </section>
  );
}

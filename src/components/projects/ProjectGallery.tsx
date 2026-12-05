"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import type { Project } from "@/data/projects";

// Cards show this many technologies; the pop-up lists them all.
const CARD_TECHNOLOGIES = 3;

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
    <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.24c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.6-2.8 5.63-5.48 5.93.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" />
  </svg>
);

// Drawn arrow, same 2px stroke as the close icon.
const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

const newTab = "(opens in a new tab or window)";

function openDialog(dialogs: Map<string, HTMLDialogElement>, slug: string) {
  const dialog = dialogs.get(slug);
  if (!dialog || dialog.open) return;
  dialog.showModal();
  // The address names the open project, so it can be shared or reloaded.
  if (window.location.hash !== `#${slug}`) history.replaceState(history.state, "", `#${slug}`);
}

export default function ProjectGallery({ projects }: { projects: Project[] }) {
  const dialogs = useRef(new Map<string, HTMLDialogElement>());
  const open = (slug: string) => openDialog(dialogs.current, slug);

  // Links such as /projects#promptling (and the old /projects/promptling pages, which redirect here) open that pop-up.
  useEffect(() => {
    const map = dialogs.current;
    const openFromHash = () => openDialog(map, decodeURIComponent(window.location.hash.slice(1)));
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  const closed = (slug: string) => {
    if (window.location.hash === `#${slug}`) history.replaceState(history.state, "", window.location.pathname + window.location.search);
  };

  return (
    <ul className="project-grid">
      {projects.map(project => {
        const extra = project.technologies.length - CARD_TECHNOLOGIES;
        return (
          <li key={project.slug} id={project.slug} className="project-card" data-project={project.slug}>
            <Image className="project-card-cover" src={`/images/projects/${project.slug}/cover.png`} alt="" width={1000} height={625} sizes="(min-width: 1024px) 380px, 100vw" />
            <div className="project-card-body">
              <div className="project-title-row">
                <h2>{project.title}</h2>
                <span className="project-year">{project.year}</span>
              </div>
              <p>{project.tagline}</p>
              <ul className="project-tech" aria-label="Technologies">
                {project.technologies.slice(0, CARD_TECHNOLOGIES).map(technology => <li key={technology}>{technology}</li>)}
                {extra > 0 && <li><span aria-hidden="true">+{extra}</span><span className="visually-hidden">and {extra} more</span></li>}
              </ul>
              <div className="project-actions">
                <button className="button project-details-button" type="button" aria-haspopup="dialog" aria-label={`${project.title} details`} onClick={() => open(project.slug)}>
                  Details <ArrowIcon />
                </button>
                <a className="project-repo" href={project.repo} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} code on GitHub ${newTab}`} title={`${project.title} on GitHub`}>
                  <GitHubIcon />
                </a>
              </div>
            </div>

            <dialog
              ref={element => { if (element) dialogs.current.set(project.slug, element); else dialogs.current.delete(project.slug); }}
              className="project-dialog"
              data-project={project.slug}
              aria-labelledby={`${project.slug}-title`}
              onClose={() => closed(project.slug)}
              // The panel fills the dialog, so a click that lands on the dialog itself is on the backdrop.
              onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
            >
              <div className="project-dialog-panel">
                <form method="dialog" className="project-dialog-close">
                  <button type="submit" aria-label="Close">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      <path d="M6 6l12 12M18 6 6 18" />
                    </svg>
                  </button>
                </form>
                <div className="project-dialog-media">
                  <Image src={`/images/projects/${project.slug}/cover.png`} alt="" width={1000} height={625} sizes="(min-width: 1024px) 500px, 100vw" />
                </div>
                <div className="project-dialog-copy">
                  <div className="project-title-row">
                    <h2 id={`${project.slug}-title`}>{project.title}</h2>
                    <span className="project-year">{project.year}</span>
                  </div>
                  <p className="project-dialog-intro">{project.intro}</p>
                  <a className="button project-dialog-repo" href={project.repo} target="_blank" rel="noopener noreferrer">
                    {project.repoLabel} <ArrowIcon /><span className="visually-hidden"> {newTab}</span>
                  </a>
                  <ul className="project-tech" aria-label="Technologies">
                    {project.technologies.map(technology => <li key={technology}>{technology}</li>)}
                  </ul>
                  {project.sections.map(section => (
                    <section key={section.title} className="project-dialog-section">
                      <h3>{section.title}</h3>
                      {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                    </section>
                  ))}
                </div>
              </div>
            </dialog>
          </li>
        );
      })}
    </ul>
  );
}

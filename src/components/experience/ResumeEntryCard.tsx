import Link from "next/link";
import Badge from "@/components/ui/Badge";
import type { ResumeEntry } from "@/data/resume";

// Explore project links to the project's card on /projects, which opens its write-up.
export default function ResumeEntryCard({ entry }: { entry: ResumeEntry }) {
  const id = entry.id;
  return (
    <article className="resume-detail" id={id} data-resume-entry="" tabIndex={-1} aria-labelledby={`heading-${id}`}>
      {entry.dates && <p className="resume-dates">{entry.dates}</p>}
      <h3 id={`heading-${id}`}>{entry.title}</h3>
      {entry.organization && <p className="resume-organization">{entry.organization}</p>}
      {entry.location && <p className="resume-location">{entry.location}</p>}
      <ul>{entry.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>
      {entry.context && <p className="resume-context">{entry.context}</p>}
      {entry.technologies && <ul className="resume-technologies" aria-label="Technologies">{entry.technologies.map(technology => <li key={technology}><Badge>{technology}</Badge></li>)}</ul>}
      {entry.projectHref && (
        <Link className="text-link" href={entry.projectHref} aria-label={`Explore project: ${entry.title}`}>
          Explore project <span aria-hidden="true">↗</span>
        </Link>
      )}
    </article>
  );
}

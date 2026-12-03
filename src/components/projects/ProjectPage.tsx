import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { resumeSections } from "@/data/resume";
import Badge from "@/components/ui/Badge";
import ProjectDetails from "./ProjectDetails";

export default function ProjectPage({
  slug,
  visual,
  after,
}: {
  slug: string;
  visual?: ReactNode;
  after?: Record<string, ReactNode>;
}) {
  const project = projects.find(project => project.slug === slug);
  if (!project) notFound();
  const technologies = resumeSections
    .flatMap(section => section.entries)
    .find(entry => entry.id === project.resumeEntryId)?.technologies;
  return (
    <section className="page-intro">
      <h1>{project.title}</h1>
      {technologies && (
        <ul className="project-technologies" aria-label="Technologies">
          {technologies.map(name => <li key={name}><Badge>{name}</Badge></li>)}
        </ul>
      )}
      <div className={visual ? "project-split" : undefined}>
        {visual}
        <div>
          <ProjectDetails project={project} after={after} />
          <Link className="text-link" href="/projects">Back to projects</Link>
        </div>
      </div>
    </section>
  );
}

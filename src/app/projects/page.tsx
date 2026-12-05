import type { Metadata } from "next";
import ProjectGallery from "@/components/projects/ProjectGallery";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Projects by Mauricio Callahan: the Riven Market pricing tool, the Promptling desktop companion for Claude, and Radar Pose.",
};

export default function Projects() {
  return (
    <section className="projects-page" aria-labelledby="projects-title">
      <header className="projects-intro">
        <p className="projects-eyebrow">Projects</p>
        <h1 id="projects-title">Things I built.</h1>
      </header>
      <p className="projects-label" aria-hidden="true">Highlighted</p>
      <ProjectGallery projects={projects} />
    </section>
  );
}

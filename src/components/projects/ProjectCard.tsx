import Link from "next/link";
import type { ComponentType } from "react";
import type { Project } from "@/data/projects";
import FireCardArt from "./FireCardArt";
import RadarPoseCardArt from "./RadarPoseCardArt";
import RivenCardArt from "./RivenCardArt";

const cardArt: Record<string, ComponentType> = {
  fire: FireCardArt,
  "riven-market": RivenCardArt,
  "radar-pose": RadarPoseCardArt,
};

export default function ProjectCard({ slug, title, sections }: Project) {
  const Art = cardArt[slug];
  // The summary is the project's own opening line, so the card never says more than the page does.
  const summary = sections[0]?.paragraphs[0];

  return (
    <li>
      <Link className="project-card" href={`/projects/${slug}`}>
        {Art && <div className="project-card-art"><Art /></div>}
        <h2>{title}</h2>
        {summary && <p>{summary}</p>}
        <span>View project &rarr;</span>
      </Link>
    </li>
  );
}

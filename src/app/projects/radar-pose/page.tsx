import type { Metadata } from "next";
import ProjectPage from "@/components/projects/ProjectPage";
import RadarPoseVisual from "@/components/projects/radar-pose/RadarPoseVisual";

export const metadata: Metadata = {
  title: "Radar Pose",
  description: "Working with a four-person team, I trained models to predict 17 body joints from radar data.",
};

export default function Page() {
  return <ProjectPage slug="radar-pose" visual={<RadarPoseVisual />} />;
}

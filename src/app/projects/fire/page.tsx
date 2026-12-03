import type { Metadata } from "next";
import ProjectPage from "@/components/projects/ProjectPage";
import FireHouseVisual from "@/components/projects/fire/FireHouseVisual";

export const metadata: Metadata = {
  title: "FIRE",
  description: "FIRE! is a budgeting app currently in progress, with a focus on concurrent ledgers and secure APIs.",
};

export default function Page() {
  return <ProjectPage slug="fire" visual={<FireHouseVisual />} />;
}

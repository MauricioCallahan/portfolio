import type { Metadata } from "next";
import InteractiveResume from "@/components/experience/InteractiveResume";

export const metadata: Metadata = {
  title: "Experience",
  description: "Education, experience, and projects of Mauricio Callahan, including a payments engineering internship at JPMorgan Chase.",
};

export default function Page() {
  return <InteractiveResume />;
}

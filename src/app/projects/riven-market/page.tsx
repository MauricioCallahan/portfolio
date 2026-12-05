import { permanentRedirect } from "next/navigation";
import { projectHref } from "@/data/projects";

// Project write-ups now open as pop-ups on /projects; old links land on this one.
export default function Page() {
  permanentRedirect(projectHref("riven-market"));
}

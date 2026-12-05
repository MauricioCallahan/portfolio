import { permanentRedirect } from "next/navigation";

// FIRE was retired from the portfolio; old links land on the projects list.
export default function Page() {
  permanentRedirect("/projects");
}

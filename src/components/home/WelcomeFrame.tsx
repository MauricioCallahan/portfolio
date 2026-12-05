import type { ReactNode } from "react";

// The frame's scroll and first-load motion live in src/styles/home.css (.welcome-frame).
export default function WelcomeFrame({ children }: { children: ReactNode }) {
  return <div className="welcome-frame">{children}</div>;
}

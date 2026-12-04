export function isActivePath(pathname: string, href: string) {
  return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
}

// Left-to-right order of the navbar tabs.
export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Me" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

const tabIndex = (pathname: string) => navLinks.findIndex(({ href }) => isActivePath(pathname, href));

// A page enters from the side of the tab the visitor came from; with no earlier tab it enters from the left.
export function getEntrySide(previous: string | null, current: string): "left" | "right" {
  if (previous === null) return "left";
  const from = tabIndex(previous);
  return from > tabIndex(current) ? "right" : "left";
}

// Paths seen by this browser tab. Recording is idempotent, so a repeated render of the same path changes nothing.
let currentPath: string | null = null;
let previousPath: string | null = null;

export function recordPath(pathname: string) {
  if (pathname === currentPath) return;
  previousPath = currentPath;
  currentPath = pathname;
}

export const getPreviousPath = () => previousPath;

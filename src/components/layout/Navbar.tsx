"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, type MouseEvent } from "react";
import { siteName } from "@/lib/site";
import { isActivePath } from "@/lib/utils";
import Container from "./Container";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Me" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

// On small screens the link list is a native popover opened by the Menu button,
// so Escape, outside clicks and focus return come from the browser.
const closeMenu = (list: HTMLElement) => {
  if (list.matches(":popover-open")) list.hidePopover();
};

export default function Navbar() {
  const pathname = usePathname();
  const listRef = useRef<HTMLUListElement>(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const update = () => {
      // A closed mobile menu has no layout: keep the last position so the highlight slides on open.
      if (!list.offsetWidth) return;
      const active = list.querySelector<HTMLAnchorElement>('a[aria-current="page"]');
      if (!active) {
        delete list.dataset.highlight;
        return;
      }
      list.style.setProperty("--nav-x", `${active.offsetLeft}px`);
      list.style.setProperty("--nav-y", `${active.offsetTop}px`);
      list.style.setProperty("--nav-width", `${active.offsetWidth}px`);
      list.style.setProperty("--nav-height", `${active.offsetHeight}px`);
      list.dataset.highlight = "true";
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(list);
    list.querySelectorAll("a").forEach((link) => observer.observe(link));
    return () => observer.disconnect();
  }, [pathname]);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;

    // The menu opens in the top layer, so place it under the navbar wherever the page is scrolled.
    const place = (event: Event) => {
      if ((event as ToggleEvent).newState !== "open") return;
      const navBottom = list.closest("nav")!.getBoundingClientRect().bottom;
      list.style.setProperty("--menu-top", `${navBottom + window.scrollY + 8}px`);
    };
    const wide = window.matchMedia("(min-width: 900px)");
    const closeOnWide = () => wide.matches && closeMenu(list);

    list.addEventListener("beforetoggle", place);
    wide.addEventListener("change", closeOnWide);
    return () => {
      list.removeEventListener("beforetoggle", place);
      wide.removeEventListener("change", closeOnWide);
    };
  }, []);

  const closeAfterNavigating = (event: MouseEvent<HTMLUListElement>) => {
    if ((event.target as Element).closest("a")) closeMenu(event.currentTarget);
  };

  return (
    <nav className="navbar" aria-label="Main navigation">
      <Container className="navbar-inner">
        <Link className="navbar-wordmark" href="/">{siteName}</Link>
        <button className="navbar-toggle" type="button" popoverTarget="navbar-menu">Menu</button>
        <ul id="navbar-menu" className="navbar-links" ref={listRef} popover="auto" onClick={closeAfterNavigating}>
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} aria-current={isActivePath(pathname, href) ? "page" : undefined}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </nav>
  );
}

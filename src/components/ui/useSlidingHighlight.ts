import { useLayoutEffect, type RefObject } from "react";

// Moves a list's .sliding-highlight::before onto its active link. CSS glides it between positions.
export function useSlidingHighlight(ref: RefObject<HTMLElement | null>, activeSelector: string, activeKey: unknown) {
  useLayoutEffect(() => {
    const list = ref.current;
    if (!list) return;

    const update = () => {
      // A hidden list (the closed mobile menu) has no layout: keep the last position so the highlight slides on open.
      if (!list.offsetWidth) return;
      const active = list.querySelector<HTMLElement>(activeSelector);
      if (!active) {
        delete list.dataset.highlight;
        return;
      }
      list.style.setProperty("--highlight-x", `${active.offsetLeft}px`);
      list.style.setProperty("--highlight-y", `${active.offsetTop}px`);
      list.style.setProperty("--highlight-width", `${active.offsetWidth}px`);
      list.style.setProperty("--highlight-height", `${active.offsetHeight}px`);
      list.dataset.highlight = "true";
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(list);
    list.querySelectorAll("a").forEach((link) => observer.observe(link));
    return () => observer.disconnect();
  }, [ref, activeSelector, activeKey]);
}

import { useEffect, useRef } from "react";

/** Observe a page's reveal targets once, without hiding content before JS runs. */
export function useScrollReveal<T extends HTMLElement>() {
  const root = useRef<T>(null);

  useEffect(() => {
    const element = root.current;
    if (!element || !("IntersectionObserver" in window)) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const targets = Array.from(element.querySelectorAll<HTMLElement>("[data-reveal]"));
    let observer: IntersectionObserver | undefined;

    const revealAll = () => {
      observer?.disconnect();
      targets.forEach((target) => { target.dataset.revealed = "true"; });
    };

    if (preference.matches) {
      revealAll();
      return;
    }

    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        (entry.target as HTMLElement).dataset.revealed = "true";
        observer?.unobserve(entry.target);
      });
    }, { threshold: 0.06, rootMargin: "0px 0px -24px 0px" });

    targets.forEach((target) => {
      target.dataset.revealReady = "true";
      observer?.observe(target);
    });

    const revealFocused = (event: FocusEvent) => {
      if (!(event.target instanceof HTMLElement)) return;
      const target = event.target.closest<HTMLElement>("[data-reveal]");
      if (target) {
        target.dataset.revealed = "true";
        observer?.unobserve(target);
      }
    };

    const onPreferenceChange = () => { if (preference.matches) revealAll(); };
    preference.addEventListener("change", onPreferenceChange);
    element.addEventListener("focusin", revealFocused);
    return () => {
      observer?.disconnect();
      preference.removeEventListener("change", onPreferenceChange);
      element.removeEventListener("focusin", revealFocused);
    };
  }, []);

  return root;
}
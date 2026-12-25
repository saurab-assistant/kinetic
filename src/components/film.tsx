"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/* KINETIC motion engine: Lenis inertia + GSAP ScrollTrigger.
   Mounted once in the store layout and rebuilt on every route change.
   - Hidden states are set by JS only, and only on elements still below the
     fold, so no-JS renders complete and nothing on screen blinks out.
   - The gate and gallery entrances are CSS keyframes (globals.css) so they
     start at first paint instead of replaying after this chunk loads.
   - prefers-reduced-motion: returns before loading anything. */

const OVERLAYS = ".drawer,.drawer-overlay,.quick-choose,.sheet-overlay";

export function FilmInit() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let cleanup = () => {};
    (async () => {
      const [{ default: Lenis }, { default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("lenis"), import("gsap"), import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({
        duration: 0.95, smoothWheel: true, anchors: true,
        prevent: (node: HTMLElement) => node.matches(OVERLAYS),
      });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const ctx = gsap.context((self) => {
        /* one-shot, batched, springy rise for anything not yet on screen */
        const rise = (sel: string, from: gsap.TweenVars, to: gsap.TweenVars = {}) => {
          const els = gsap.utils.toArray<HTMLElement>(sel)
            .filter(el => el.getBoundingClientRect().top > window.innerHeight);
          if (!els.length) return;
          gsap.set(els, { opacity: 0, ...from });
          ScrollTrigger.batch(els, {
            start: "top 92%", once: true, interval: 0.06,
            onEnter: batch => {
              self.add(() => {
                gsap.to(batch, {
                  opacity: 1, x: 0, y: 0,
                  duration: 0.7, ease: "back.out(1.5)", stagger: 0.07, overwrite: true,
                  clearProps: "transform,opacity", ...to,
                });
              });
            },
          });
        };

        rise(".sl-group", { x: -70 }, { duration: 0.6, ease: "back.out(1.8)" });
        rise(".sl-row", { y: 46 });
        rise(".sl-slip", { y: 60 }, { stagger: 0.09, ease: "back.out(1.7)" });
        rise(".sl-lab-grid > div", { y: 54 }, { stagger: 0.1, ease: "back.out(1.9)" });
        rise(".sl-quotes > figure", { y: 36 });
        rise(".sl-news > *", { y: 40 });
        rise(".card", { y: 44 });

        /* gate exit: shoe accelerates out ahead of the page, type lags behind */
        if (document.querySelector(".sl-gate")) {
          const exit = { trigger: ".sl-gate", start: "top top+=88", end: "bottom top", scrub: true };
          gsap.fromTo(".sl-gate-media", { xPercent: 0, scale: 1 }, { xPercent: 9, scale: 1.08, ease: "none", scrollTrigger: { ...exit } });
          gsap.fromTo(".sl-gate-title", { xPercent: 0 }, { xPercent: -7, ease: "none", scrollTrigger: { ...exit } });
        }

        /* lab photograph drifts inside its oversized frame */
        if (document.querySelector(".sl-lab-media")) {
          gsap.fromTo(".sl-lab-media", { yPercent: -5 }, {
            yPercent: 5, ease: "none",
            scrollTrigger: { trigger: ".sl-lab-stage", start: "top bottom", end: "bottom top", scrub: true },
          });
        }

        /* PDP: gallery eases back as the reader scrolls into the details */
        if (document.querySelector(".gallery-main")) {
          gsap.fromTo(".gallery-main", { scale: 1 }, {
            scale: 0.965, ease: "none",
            scrollTrigger: { trigger: ".gallery-main", start: "top top+=61", end: "bottom top", scrub: true },
          });
        }
      });

      /* Filters, menus and late fonts change page height; stale triggers could
         leave content hidden, so re-measure whenever the body resizes. */
      let timer: ReturnType<typeof setTimeout> | undefined;
      const ro = new ResizeObserver(() => {
        clearTimeout(timer);
        timer = setTimeout(() => ScrollTrigger.refresh(), 120);
      });
      ro.observe(document.body);

      cleanup = () => {
        clearTimeout(timer);
        ro.disconnect();
        ctx.revert();
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
      };
    })();
    return () => { cancelled = true; cleanup(); };
  }, [pathname]);
  return null;
}

"use client";
import { useEffect } from "react";

/* KINETIC motion engine: Lenis inertia + GSAP ScrollTrigger.
   Springier than Aurelia (back.out overshoot, snappier Lenis) but
   initial states are JS-only, so no-JS / reduced-motion = static page. */
export function FilmInit() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cleanup = () => {};
    let cancelled = false;
    (async () => {
      const [{ default: Lenis }, gsapMod, stMod] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      const gsap = gsapMod.default;
      const ScrollTrigger = stMod.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const ctx = gsap.context(() => {
        /* hero entrance — shoe lands with a spring, type punches in */
        gsap.fromTo(".k-hero-img", { scale: 1.16, xPercent: 2.5 }, { scale: 1.03, xPercent: 0, duration: 1.9, ease: "expo.out" });
        gsap.fromTo(".k-line > span", { yPercent: 118, rotate: 2.5 }, { yPercent: 0, rotate: 0, duration: 1.05, ease: "back.out(1.35)", stagger: 0.11, delay: 0.15 });
        gsap.fromTo(".k-hero-fade", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.85, ease: "back.out(1.6)", stagger: 0.1, delay: 0.75 });

        /* hero exit — shoe accelerates away, type lags */
        gsap.to(".k-hero-img", {
          scale: 1.14, xPercent: -3, ease: "none",
          scrollTrigger: { trigger: ".k-hero", start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to(".k-hero-copy", {
          yPercent: -22, opacity: 0.1, ease: "none",
          scrollTrigger: { trigger: ".k-hero", start: "top top", end: "bottom top", scrub: true },
        });

        /* manifesto words light up with scroll */
        gsap.fromTo(".k-word", { opacity: 0.13 }, {
          opacity: 1, ease: "none", stagger: 0.05,
          scrollTrigger: { trigger: ".k-manifesto", start: "top 80%", end: "center 40%", scrub: true },
        });

        /* chapters: diagonal clip reveal + parallax + title spring */
        document.querySelectorAll<HTMLElement>(".k-chapter").forEach((el) => {
          const img = el.querySelector(".k-chapter-img");
          gsap.fromTo(el, { clipPath: "inset(10% 4% 10% 4%)" }, {
            clipPath: "inset(0% 0% 0% 0%)", ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "top 15%", scrub: true },
          });
          if (img) gsap.fromTo(img, { scale: 1.2, yPercent: -4 }, {
            scale: 1.04, yPercent: 4, ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          });
          const title = el.querySelector(".k-chapter-title");
          if (title) gsap.fromTo(title, { y: 90, opacity: 0, rotate: 1.5 }, {
            y: 0, opacity: 1, rotate: 0, duration: 0.95, ease: "back.out(1.4)",
            scrollTrigger: { trigger: el, start: "top 55%" },
          });
        });

        /* springy reveals */
        document.querySelectorAll<HTMLElement>("[data-k-reveal]").forEach((el) => {
          gsap.fromTo(el, { y: 64, opacity: 0 }, {
            y: 0, opacity: 1, duration: 0.95, ease: "back.out(1.25)",
            scrollTrigger: { trigger: el, start: "top 88%" },
          });
        });

        /* pieces drift at alternating speeds */
        document.querySelectorAll<HTMLElement>(".k-piece-img").forEach((el, i) => {
          gsap.fromTo(el, { yPercent: i % 2 ? 5 : -3 }, {
            yPercent: i % 2 ? -3 : 5, ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          });
        });

        /* closing line springs up */
        gsap.fromTo(".k-closing-line > span", { yPercent: 118, rotate: 2 }, {
          yPercent: 0, rotate: 0, duration: 1.0, ease: "back.out(1.4)", stagger: 0.12,
          scrollTrigger: { trigger: ".k-closing", start: "top 68%" },
        });
      });

      cleanup = () => { ctx.revert(); gsap.ticker.remove(tick); lenis.destroy(); };
    })();
    return () => { cancelled = true; cleanup(); };
  }, []);
  return null;
}

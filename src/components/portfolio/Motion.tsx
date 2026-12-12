import { useEffect } from "react";

/** GSAP + ScrollTrigger effects, loaded lazily and skipped for reduced motion. */
export function Motion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;
    let refreshTimer: ReturnType<typeof setTimeout> | undefined;

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        ctx = gsap.context(() => {
          // Web-shoot entrances (fromTo ensures visibility once triggered)
          gsap.utils.toArray<HTMLElement>("[data-shoot]").forEach((el, i) => {
            gsap.fromTo(
              el,
              { x: i % 2 ? 40 : -40, opacity: 0 },
              {
                x: 0,
                opacity: 1,
                duration: 0.5,
                ease: "back.out(1.4)",
                delay: (i % 4) * 0.06,
                scrollTrigger: { trigger: el, start: "top 92%", once: true },
              },
            );
          });
          // Floating pills
          gsap.utils.toArray<HTMLElement>("[data-bob]").forEach((el, i) => {
            gsap.to(el, {
              y: -4,
              duration: 1.5 + (i % 3) * 0.3,
              ease: "sine.inOut",
              yoyo: true,
              repeat: -1,
              delay: i * 0.14,
            });
          });
          // Parallax webs
          gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
            const f = Number(el.dataset["parallax"] ?? 0);
            gsap.to(el, {
              yPercent: f * 100,
              ease: "none",
              scrollTrigger: {
                trigger: el.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            });
          });
        });
        refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 400);
      },
    );

    // Magnetic buttons (desktop)
    const fine = window.matchMedia("(pointer: fine)").matches;
    const els = fine ? Array.from(document.querySelectorAll<HTMLElement>("[data-magnetic]")) : [];
    const handlers = els.map((el) => {
      const move = (e: PointerEvent) => {
        const b = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * 0.2}px, ${(e.clientY - b.top - b.height / 2) * 0.3}px)`;
      };
      const out = () => {
        el.style.transform = "";
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", out);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", out);
      };
    });

    return () => {
      cancelled = true;
      clearTimeout(refreshTimer);
      ctx?.revert();
      handlers.forEach((h) => h());
    };
  }, []);
  return null;
}

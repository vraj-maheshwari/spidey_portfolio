import { useEffect, useRef } from "react";
import { marquee, spideyArt } from "@/data/content";

function Row({
  dir,
  className,
  innerRef,
}: {
  dir: 1 | -1;
  className: string;
  innerRef: React.RefObject<HTMLDivElement | null>;
}) {
  const items = [...marquee, ...marquee];
  return (
    <div
      className={`relative w-[112%] -translate-x-[6%] overflow-hidden py-3 md:py-4 ${className}`}
    >
      <div ref={innerRef} data-dir={dir} className="marquee-track">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
            {items.map((t, i) => (
              <span key={i} className="flex shrink-0 items-center">
                <span className="marquee-text mx-4 whitespace-nowrap font-display text-lg font-black italic uppercase tracking-widest drop-shadow-xs md:mx-6 md:text-2xl">
                  {t}
                </span>
                {i % 2 === 0 ? (
                  <img
                    src={spideyArt.badge}
                    alt=""
                    aria-hidden="true"
                    className="mx-3 h-7 w-7 shrink-0 rounded-md object-cover shadow-md md:mx-5 md:h-9 md:w-9"
                  />
                ) : (
                  <img
                    src={spideyArt.web}
                    alt=""
                    aria-hidden="true"
                    className="mx-3 h-7 w-7 shrink-0 object-contain invert opacity-85 drop-shadow-md md:mx-5 md:h-9 md:w-9"
                  />
                )}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Marquee() {
  const a = useRef<HTMLDivElement>(null);
  const b = useRef<HTMLDivElement>(null);
  const tweensRef = useRef<{ timeScale: (v?: number) => number; kill: () => void }[]>([]);
  const gsapRef = useRef<typeof import("gsap").gsap | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cleanup = () => {};
    let cancelled = false;

    void import("gsap").then(({ gsap }) => {
      if (cancelled || !a.current || !b.current) return;
      gsapRef.current = gsap;
      const tweens = [a.current, b.current].map((el) => {
        const dir = Number(el.dataset["dir"]);
        gsap.set(el, { xPercent: dir === 1 ? -50 : 0 });
        return gsap.to(el, {
          xPercent: dir === 1 ? 0 : -50,
          duration: dir === 1 ? 36 : 30,
          ease: "none",
          repeat: -1,
        });
      });
      tweensRef.current = tweens as unknown as typeof tweensRef.current;

      const wave = gsap.to(".marquee-text", {
        y: -3,
        yoyo: true,
        repeat: -1,
        duration: 0.85,
        ease: "sine.inOut",
        stagger: 0.08,
      });

      let last = window.scrollY;
      let raf = 0;
      const onScroll = () => {
        const v = Math.min(3.5, 1 + Math.abs(window.scrollY - last) / 25);
        last = window.scrollY;
        tweens.forEach((t) => gsap.to(t, { timeScale: v, duration: 0.2, overwrite: true }));
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() =>
          tweens.forEach((t) => gsap.to(t, { timeScale: 1, duration: 0.8, delay: 0.1 })),
        );
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      cleanup = () => {
        window.removeEventListener("scroll", onScroll);
        tweens.forEach((t) => t.kill());
        wave.kill();
      };
    });

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  const slow = () => {
    if (!gsapRef.current || !tweensRef.current.length) return;
    gsapRef.current.to(tweensRef.current, { timeScale: 0.15, duration: 0.6, ease: "power2.out" });
  };
  const resume = () => {
    if (!gsapRef.current || !tweensRef.current.length) return;
    gsapRef.current.to(tweensRef.current, { timeScale: 1, duration: 0.6, ease: "power2.out" });
  };

  return (
    <div
      aria-label="Skills ribbon"
      role="marquee"
      onMouseEnter={slow}
      onMouseLeave={resume}
      className="relative z-40 overflow-hidden bg-surface py-14 md:py-16"
    >
      <span className="sr-only">{marquee.join(", ")}</span>
      <div aria-hidden="true">
        <Row
          dir={-1}
          innerRef={a}
          className="relative z-20 rotate-[4deg] border-y-[3px] border-black bg-[#a31515] text-white shadow-[0_10px_24px_rgba(0,0,0,0.4)]"
        />
        <Row
          dir={1}
          innerRef={b}
          className="relative z-10 -mt-5 -rotate-[4deg] border-y-[3px] border-[#a31515] bg-[#111111] text-[#e01b24] shadow-[0_5px_18px_rgba(0,0,0,0.5)] md:-mt-7"
        />
      </div>
    </div>
  );
}

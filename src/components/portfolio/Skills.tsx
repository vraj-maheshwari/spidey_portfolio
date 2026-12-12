import { useEffect, useRef } from "react";
import { skills, spideyArt } from "@/data/content";
import { Section, SectionHeading } from "./shared";

export function Skills() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgWebRef = useRef<HTMLImageElement>(null);
  const spideyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let ctx: { revert: () => void } | undefined;

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (cancelled || !sectionRef.current) return;
        gsap.registerPlugin(ScrollTrigger);

        ctx = gsap.context(() => {
          gsap.fromTo(
            ".matrix-item",
            { y: 24, opacity: 0, x: -12 },
            {
              y: 0,
              opacity: 1,
              x: 0,
              duration: 0.45,
              stagger: 0.04,
              ease: "back.out(1.4)",
              scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true },
            },
          );
          if (bgWebRef.current) {
            gsap.to(bgWebRef.current, {
              scale: 1.06,
              opacity: 0.06,
              repeat: -1,
              yoyo: true,
              duration: 5,
              ease: "sine.inOut",
            });
          }
          if (spideyRef.current) {
            gsap.to(spideyRef.current, {
              rotation: 5,
              transformOrigin: "top center",
              repeat: -1,
              yoyo: true,
              duration: 3.2,
              ease: "sine.inOut",
            });
          }
        }, sectionRef);
      },
    );

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <Section id="skills" labelledBy="skills-title" className="border-t border-line bg-surface">
      <div ref={sectionRef} className="relative mx-auto max-w-5xl">
        {/* Centered pulsing web background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
        >
          <img
            ref={bgWebRef}
            src={spideyArt.web}
            alt=""
            className="h-[520px] w-[520px] object-contain opacity-[0.04] mix-blend-multiply select-none md:h-[760px] md:w-[760px]"
          />
        </div>

        {/* Hanging Spider-Man reference PNG on thread */}
        <div
          ref={spideyRef}
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-0 z-30 hidden origin-top flex-col items-center sm:flex md:-top-28 md:right-4"
        >
          <div className="h-16 w-[2px] bg-gradient-to-b from-transparent to-gray-400 opacity-60 md:h-24" />
          <img
            src={spideyArt.hang}
            alt=""
            className="-mt-2 h-auto w-24 object-contain drop-shadow-lg select-none md:w-36"
          />
        </div>

        <div className="relative z-10">
          <SectionHeading
            eyebrow="Arsenal & expertise"
            title="Technical skills"
            id="skills-title"
          />
          <ul className="mx-auto grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4">
            {skills.map((s) => (
              <li
                key={s.name}
                className="matrix-item group relative flex items-center justify-between gap-3 overflow-hidden rounded-xl border border-line bg-[#f9fafd]/95 px-5 py-3.5 shadow-xs backdrop-blur-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#a31515] hover:shadow-[0_8px_20px_rgba(163,21,21,0.18)]"
              >
                {/* Reference left-to-right crimson flood sweep */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 z-0 -translate-x-full bg-[#a31515] transition-transform duration-400 ease-out group-hover:translate-x-0"
                />
                <div className="relative z-10 flex min-w-0 items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#a31515] shadow-[0_0_8px_rgba(163,21,21,0.6)] transition-colors duration-300 group-hover:bg-white"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-black uppercase leading-snug tracking-tight text-ink transition-colors duration-300 group-hover:text-white md:text-base">
                      {s.name}
                    </p>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-label transition-colors duration-300 group-hover:text-white/80">
                      {s.category}
                    </p>
                  </div>
                </div>
                <span
                  className={`relative z-10 shrink-0 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider shadow-xs transition-colors duration-300 ${
                    s.level === "ADVANCED"
                      ? "bg-[#a31515]/10 text-[#a31515] group-hover:bg-black group-hover:text-white"
                      : "bg-white text-ink group-hover:bg-black group-hover:text-white"
                  }`}
                >
                  {s.level}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

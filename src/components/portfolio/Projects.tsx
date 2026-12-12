import { useCallback, useEffect, useRef, useState } from "react";
import {
  Activity,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Globe,
  Images,
  X,
} from "lucide-react";
import { projects, spideyArt, type Project, type ProjectCat } from "@/data/content";
import { FilterChips, Section, SectionHeading } from "./shared";

const FILTERS = ["All", "AI/ML", "Web", "Security"] as const;
type F = (typeof FILTERS)[number];

/** Renders real project screenshots or a styled comic architecture banner when screenshots aren't bundled. */
function ProjectVisual({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (e: React.MouseEvent<HTMLButtonElement>) => void;
}) {
  const [missing, setMissing] = useState(!project.image);
  const shotCount = project.images.length;

  if (!missing && project.image) {
    return (
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View screenshots for ${project.title}`}
        className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-line bg-ink/5 text-left"
      >
        <img
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          loading="lazy"
          decoding="async"
          onError={() => setMissing(true)}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        {shotCount > 0 && (
          <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-full bg-bar/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-xs shadow-sm">
            <Images className="h-3 w-3 text-red-bright" aria-hidden="true" />
            {shotCount} {shotCount === 1 ? "preview" : "screens"}
          </span>
        )}
      </button>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${project.title} architecture preview`}
      className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden border-b border-line bg-gradient-to-br from-[#0f1424] via-[#14203e] to-[#2a0a0d] p-5 text-white"
    >
      <img
        src={spideyArt.web}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 object-contain invert opacity-15 select-none"
      />
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-red-soft backdrop-blur-xs">
          <Activity className="h-3.5 w-3.5 text-red-bright" aria-hidden="true" />
          {project.categories.join(" · ")}
        </span>
        <img
          src={spideyArt.badge}
          alt=""
          aria-hidden="true"
          className="h-7 w-7 rounded-md object-cover opacity-90 shadow-sm"
        />
      </div>
      <div className="relative z-10 my-auto py-2">
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-red-soft">
          {project.badge ?? "Production Architecture"}
        </p>
        <p className="mt-1 line-clamp-2 font-display text-lg font-black italic uppercase leading-tight tracking-tight text-white">
          {project.title}
        </p>
      </div>
      <div className="relative z-10 flex flex-wrap gap-1.5 border-t border-white/15 pt-2">
        {project.stack.slice(0, 4).map((tech) => (
          <span
            key={tech}
            className="rounded border border-white/15 bg-white/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white/85"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Projects() {
  const [f, setF] = useState<F>("All");
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [slide, setSlide] = useState(0);

  const sectionRef = useRef<HTMLDivElement>(null);
  const webRef = useRef<HTMLImageElement>(null);
  const standRef = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const touchX = useRef(0);

  const list = projects.filter((p) => f === "All" || p.categories.includes(f as ProjectCat));

  const go = useCallback(
    (d: number) => {
      if (!activeProject) return;
      const total = activeProject.images.length;
      if (total <= 1) return;
      setSlide((i) => (i + d + total) % total);
    },
    [activeProject],
  );

  const close = () => {
    setActiveProject(null);
    opener.current?.focus();
  };

  useEffect(() => {
    if (!activeProject) return;
    closeBtn.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeProject, go]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let ctx: { revert: () => void } | undefined;

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (cancelled || !sectionRef.current) return;
        gsap.registerPlugin(ScrollTrigger);

        ctx = gsap.context(() => {
          if (standRef.current) {
            gsap.fromTo(
              standRef.current,
              { y: 90, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: "back.out(1.7)",
                scrollTrigger: { trigger: sectionRef.current, start: "top 75%", once: true },
              },
            );
            gsap.to(standRef.current, {
              y: -10,
              repeat: -1,
              yoyo: true,
              duration: 2.5,
              ease: "sine.inOut",
              delay: 0.9,
            });
          }
          if (webRef.current) {
            gsap.set(webRef.current, { transformOrigin: "top right" });
            gsap.to(webRef.current, {
              rotation: 8,
              repeat: -1,
              yoyo: true,
              duration: 6,
              ease: "sine.inOut",
            });
            gsap.to(webRef.current, {
              scale: 1.1,
              opacity: 0.07,
              repeat: -1,
              yoyo: true,
              duration: 4,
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
    <Section id="projects" labelledBy="proj-title" className="border-t border-line bg-surface">
      <div ref={sectionRef} className="relative mx-auto max-w-6xl">
        {/* Top-right swaying reference web */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 z-0 overflow-hidden"
        >
          <img
            ref={webRef}
            src={spideyArt.web}
            alt=""
            className="h-[440px] w-[440px] translate-x-1/4 -translate-y-1/4 object-contain opacity-[0.04] mix-blend-multiply select-none md:h-[650px] md:w-[650px]"
          />
        </div>

        {/* Bottom-left standing Spider-Man reference PNG */}
        <div
          ref={standRef}
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-4 z-30 hidden lg:block xl:-left-16"
        >
          <img
            src={spideyArt.stand}
            alt=""
            className="h-auto w-32 object-contain drop-shadow-2xl select-none xl:w-44"
          />
        </div>

        <div className="relative z-10">
          <SectionHeading eyebrow="Featured works" title="Projects" id="proj-title" />
          <FilterChips options={FILTERS} value={f} onChange={setF} label="Filter projects" />
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => {
              const main = p.live ?? p.github;
              const shotCount = p.images.length;
              return (
                <li
                  key={p.title}
                  className="project-item group sense relative flex flex-col overflow-hidden rounded-2xl border border-line bg-[#f9fafd]/95 shadow-card backdrop-blur-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#a31515] hover:shadow-[0_14px_32px_rgba(163,21,21,0.16)]"
                >
                  {/* Signature reference crimson top-bar wipe */}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 z-20 h-1 w-full -translate-x-full bg-[#a31515] transition-transform duration-500 ease-out group-hover:translate-x-0"
                  />

                  {/* Real Project Screenshot Preview or Architecture Plaque */}
                  <ProjectVisual
                    project={p}
                    onOpen={(e) => {
                      opener.current = e.currentTarget;
                      setActiveProject(p);
                      setSlide(0);
                    }}
                  />

                  <div className="flex flex-1 flex-col p-6">
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                      <h3 className="font-display text-lg font-black italic uppercase leading-tight text-ink transition-colors duration-300 group-hover:text-[#a31515]">
                        {p.title}
                      </h3>
                      {main ? (
                        <a
                          href={main}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${p.title}`}
                          className="-m-2 flex h-11 w-11 items-center justify-center text-label transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#a31515]"
                        >
                          <ExternalLink className="h-5 w-5" />
                        </a>
                      ) : (
                        <ExternalLink className="h-5 w-5 text-line" aria-hidden="true" />
                      )}
                    </div>
                    {p.badge && (
                      <span className="pill mt-2 w-fit border-[#a31515] text-[#a31515]">
                        {p.badge}
                      </span>
                    )}
                    <p className="mt-3 text-[15px] leading-relaxed text-body">{p.description}</p>
                    <p className="mt-3 text-sm leading-relaxed text-body">
                      <span className="font-bold text-ink">Architecture &amp; Scope: </span>
                      {p.impact}
                    </p>
                    <hr className="my-4 border-line" />
                    <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
                      {p.stack.map((s) => (
                        <li
                          key={s}
                          className="rounded-md border border-line bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-body transition-colors duration-300 group-hover:border-[#a31515]/30 group-hover:text-[#a31515]"
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto flex flex-wrap gap-2 pt-5">
                      {p.live && (
                        <a
                          href={p.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="press inline-flex min-h-11 items-center gap-2 rounded-[12px] bg-[#a31515] px-4 text-xs font-bold uppercase tracking-wider text-white shadow-btn transition-colors hover:bg-[#7a0f0f]"
                        >
                          <Globe className="h-4 w-4" /> Live
                        </a>
                      )}
                      {p.github && (
                        <a
                          href={p.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="press inline-flex min-h-11 items-center gap-2 rounded-[12px] bg-navy px-4 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-black"
                        >
                          <Github className="h-4 w-4" /> GitHub
                        </a>
                      )}
                      {shotCount > 1 && (
                        <button
                          type="button"
                          onClick={(e) => {
                            opener.current = e.currentTarget;
                            setActiveProject(p);
                            setSlide(0);
                          }}
                          className="pill press min-h-11 cursor-pointer gap-1.5"
                        >
                          <Images className="h-3.5 w-3.5 text-red" /> Gallery
                        </button>
                      )}
                      {!p.live && !p.github && shotCount <= 1 && (
                        <span className="pill min-h-11 text-label">
                          Source private / in progress
                        </span>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Interactive Project Screenshot Gallery Lightbox */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeProject.title} screenshots`}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-bar/90 p-4 animate-in fade-in"
          onClick={(e) => e.target === e.currentTarget && close()}
          onTouchStart={(e) => {
            touchX.current = e.touches[0]?.clientX ?? 0;
          }}
          onTouchEnd={(e) => {
            const dx = (e.changedTouches[0]?.clientX ?? 0) - touchX.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          }}
        >
          <div className="relative w-full max-w-4xl rounded-[28px] bg-surface p-4 shadow-card sm:p-6">
            <button
              ref={closeBtn}
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-3 top-3 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-surface text-ink shadow-card hover:text-red"
            >
              <X />
            </button>
            <img
              key={activeProject.images[slide]}
              src={activeProject.images[slide] ?? activeProject.image}
              alt={`${activeProject.title} screenshot ${slide + 1}`}
              className="aspect-[16/10] w-full rounded-[20px] bg-ink/5 object-contain"
            />
            <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 pt-4">
              <button
                type="button"
                onClick={() => go(-1)}
                disabled={activeProject.images.length <= 1}
                aria-label="Previous screenshot"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-navy text-primary-foreground hover:bg-[#a31515] disabled:opacity-40"
              >
                <ChevronLeft />
              </button>
              <div className="min-w-0 text-center">
                <p className="font-bold uppercase text-ink">{activeProject.title}</p>
                <p className="text-sm text-label">
                  Screenshot {slide + 1} / {activeProject.images.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => go(1)}
                disabled={activeProject.images.length <= 1}
                aria-label="Next screenshot"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-navy text-primary-foreground hover:bg-[#a31515] disabled:opacity-40"
              >
                <ChevronRight />
              </button>
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}

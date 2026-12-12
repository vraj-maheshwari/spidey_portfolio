import { useEffect, useRef, useState } from "react";
import { ArrowDown, Download, Eye, EyeOff } from "lucide-react";
import { profile, spideyArt } from "@/data/content";

/** Full-bleed Hero with Spider-Man mask layer over Vraj's portrait + GSAP elastic spotlight reveal. */
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const maskLayerRef = useRef<HTMLImageElement>(null);
  const websRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);

  const [showFace, setShowFace] = useState(false);
  const [touch, setTouch] = useState(false);
  const [photoSrc, setPhotoSrc] = useState(profile.photo);

  const maskState = useRef({
    x: 500,
    y: 400,
    alpha: 1,
    size: 50,
  });
  const qxRef = useRef<((v: number) => void) | null>(null);
  const qyRef = useRef<((v: number) => void) | null>(null);
  const gsapRef = useRef<typeof import("gsap").gsap | null>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    setTouch(window.matchMedia("(hover: none)").matches);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sec = sectionRef.current;
    if (sec) {
      maskState.current.x = sec.clientWidth * 0.55;
      maskState.current.y = sec.clientHeight * 0.42;
    }

    if (reduced) return;

    let cancelled = false;
    let ctx: { revert: () => void } | undefined;
    let removeTicker = () => {};

    void import("gsap").then(({ gsap }) => {
      if (cancelled) return;
      gsapRef.current = gsap;

      ctx = gsap.context(() => {
        // Entrance timeline matching reference
        const tl = gsap.timeline({ defaults: { ease: "back.out(1.7)" } });
        if (websRef.current) {
          tl.fromTo(
            websRef.current.children,
            { opacity: 0, scale: 0.5 },
            { opacity: 0.48, scale: 1, duration: 1.8, stagger: 0.35, ease: "power3.out" },
          );
          gsap.to(websRef.current.children, {
            rotation: 360,
            duration: 120,
            repeat: -1,
            ease: "linear",
          });
          gsap.to(websRef.current.children, {
            scale: 1.1,
            duration: 4,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
          });
        }
        if (eyebrowRef.current) {
          tl.fromTo(
            eyebrowRef.current,
            { x: -80, opacity: 0 },
            { x: 0, opacity: 1, duration: 1.0 },
            "-=1.4",
          );
        }
        if (titleRef.current) {
          tl.fromTo(
            titleRef.current,
            { x: -120, opacity: 0, skewX: -12 },
            { x: 0, opacity: 1, skewX: 0, duration: 1.0 },
            "-=0.8",
          );
        }
        if (metaRef.current) {
          tl.fromTo(
            metaRef.current.children,
            { y: 32, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: "back.out(2)" },
            "-=0.7",
          );
        }
      }, sectionRef);

      // Smooth cursor spotlight tracking via quickTo + ticker
      qxRef.current = gsap.quickTo(maskState.current, "x", { duration: 0.3, ease: "power4.out" });
      qyRef.current = gsap.quickTo(maskState.current, "y", { duration: 0.3, ease: "power4.out" });

      const tick = () => {
        const el = maskLayerRef.current;
        if (!el) return;
        const { x, y, alpha, size } = maskState.current;
        const grad = `radial-gradient(circle ${size}px at ${x}px ${y}px, rgba(0,0,0,${alpha}) 0%, rgba(0,0,0,${Math.min(1, alpha + 0.85)}) 42%, rgba(0,0,0,1) 100%)`;
        el.style.webkitMaskImage = grad;
        el.style.maskImage = grad;
      };
      gsap.ticker.add(tick);
      removeTicker = () => gsap.ticker.remove(tick);
    });

    return () => {
      cancelled = true;
      ctx?.revert();
      removeTicker();
      clearTimeout(hideTimerRef.current);
    };
  }, []);

  const updatePointer = (clientX: number, clientY: number) => {
    const b = sectionRef.current?.getBoundingClientRect();
    if (!b) return;
    const lx = clientX - b.left;
    const ly = clientY - b.top;
    if (qxRef.current && qyRef.current) {
      qxRef.current(lx);
      qyRef.current(ly);
    } else if (maskLayerRef.current) {
      maskState.current.x = lx;
      maskState.current.y = ly;
    }
  };

  const openPortal = () => {
    clearTimeout(hideTimerRef.current);
    if (showFace) return;
    const gsap = gsapRef.current;
    if (gsap) {
      gsap.to(maskState.current, {
        alpha: 0,
        size: 620,
        duration: 0.8,
        ease: "elastic.out(1, 0.7)",
        overwrite: "auto",
      });
    }
  };

  const closePortal = (delay = 0) => {
    clearTimeout(hideTimerRef.current);
    if (showFace) return;
    hideTimerRef.current = setTimeout(() => {
      const gsap = gsapRef.current;
      if (gsap) {
        gsap.to(maskState.current, {
          alpha: 1,
          size: 50,
          duration: 1.1,
          ease: "power4.inOut",
          overwrite: "auto",
        });
      }
    }, delay);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    updatePointer(e.clientX, e.clientY);
    if (e.pointerType === "mouse" && maskState.current.alpha > 0.5 && !showFace) {
      openPortal();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest("a,button")) return;
    updatePointer(e.clientX, e.clientY);
    openPortal();
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") closePortal(900);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-labelledby="hero-title"
      onPointerMove={handlePointerMove}
      onPointerEnter={openPortal}
      onPointerLeave={() => closePortal(0)}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="relative isolate flex min-h-[calc(100svh-4rem)] w-full cursor-crosshair items-center overflow-hidden bg-surface px-5 py-16 sm:px-8"
      style={{ touchAction: "pan-y" }}
    >
      {/* Bottom Identity Layer: Locked 1600:893 frame so Vraj's portrait matches Spider-Man 1:1 on every screen */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden bg-white select-none [container-type:size]">
        <div className="relative left-1/2 top-1/2 h-[max(100cqh,calc(100cqw*0.558125))] w-[max(100cqw,calc(100cqh*1.791713))] -translate-x-1/2 -translate-y-1/2 bg-white">
          <img
            src={photoSrc}
            onError={() => setPhotoSrc(profile.photoFallback)}
            alt={showFace ? `Portrait of ${profile.name}` : ""}
            aria-hidden={!showFace}
            fetchPriority="high"
            className="absolute left-1/2 top-[0.8%] h-auto w-[85%] max-w-none -translate-x-1/2"
          />
        </div>
      </div>

      {/* Top Mask Layer: High-res Spider-Man portrait with GSAP radial cutout */}
      <img
        ref={maskLayerRef}
        src={spideyArt.mask}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className={`pointer-events-none absolute inset-0 z-20 h-full w-full object-cover object-center transition-opacity duration-500 select-none ${showFace ? "opacity-0" : "opacity-100"}`}
        style={{ WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat" }}
      />

      {/* Animated Reference Corner Spider Webs */}
      <div
        ref={websRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[25] overflow-hidden select-none"
      >
        <img
          src={spideyArt.web}
          alt=""
          className="absolute left-0 top-0 h-44 w-44 -translate-x-1/4 -translate-y-1/4 object-contain opacity-40 mix-blend-multiply sm:h-64 sm:w-64 sm:opacity-50 md:h-[400px] md:w-[400px]"
        />
        <img
          src={spideyArt.web}
          alt=""
          className="absolute bottom-0 right-0 h-52 w-52 translate-x-1/4 translate-y-1/4 object-contain opacity-40 mix-blend-multiply sm:h-72 sm:w-72 sm:opacity-50 md:h-[500px] md:w-[500px]"
        />
      </div>

      {/* Foreground Copy */}
      <div className="relative z-30 mx-auto w-full max-w-6xl pointer-events-none">
        <div className="-mx-4 max-w-xl rounded-[28px] bg-surface/80 px-5 py-7 backdrop-blur-[2px] sm:mx-0 sm:bg-surface/65 md:bg-transparent md:px-0 md:py-0 md:backdrop-blur-none">
          <div className="pointer-events-auto mb-5 flex flex-wrap items-center gap-2.5">
            {profile.available && (
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/95 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-ink shadow-card">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-online opacity-60" />
                  <span className="relative h-2.5 w-2.5 rounded-full bg-online" />
                </span>
                Open to opportunities
              </p>
            )}
            <a
              href="#certificates"
              className="press inline-flex items-center gap-2 rounded-full border border-[#d97757]/50 bg-surface/95 py-1 pl-1.5 pr-3.5 text-xs font-bold uppercase tracking-wider text-ink shadow-card transition-colors hover:border-[#a31515] hover:text-[#a31515]"
            >
              <img
                src={profile.featuredCredential.badgeImage}
                alt={profile.featuredCredential.shortLabel}
                className="h-5 w-5 rounded-full object-contain"
              />
              {profile.featuredCredential.shortLabel}
            </a>
          </div>
          <p ref={eyebrowRef} className="eyebrow mb-3 drop-shadow-xs">
            {profile.eyebrow}
          </p>
          <h1
            id="hero-title"
            ref={titleRef}
            className="comic-hero text-[clamp(2.75rem,8vw,6.25rem)] text-ink"
          >
            {profile.firstName}
            <br />
            {profile.lastName}
            <span className="text-red-bright">.</span>
          </h1>
          <div ref={metaRef} className="mt-5">
            <p className="text-lg font-bold text-ink md:text-xl">{profile.subtitle}</p>
            <p className="mt-2.5 max-w-md text-body font-medium">{profile.tagline}</p>
            <div className="pointer-events-auto mt-7 flex flex-wrap gap-3">
              <a
                href="#projects"
                data-magnetic
                className="press inline-flex min-h-12 items-center gap-2 rounded-[12px] bg-[#a31515] px-7 font-bold text-sm uppercase tracking-wider text-white shadow-[0_8px_22px_rgba(163,21,21,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#7a0f0f] hover:shadow-[0_12px_26px_rgba(163,21,21,0.5)]"
              >
                Explore projects <ArrowDown className="h-4 w-4" />
              </a>
              <a
                href={profile.resume}
                download="Vraj_Maheshwari_Resume.pdf"
                data-magnetic
                className="press group inline-flex min-h-12 items-center gap-2 rounded-[12px] bg-[#111318] px-6 font-bold text-sm uppercase tracking-wider text-white shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:bg-black hover:shadow-[0_12px_24px_rgba(0,0,0,0.25)]"
              >
                <Download className="h-4 w-4 transition-transform group-hover:scale-110" />{" "}
                VRAJ_RESUME.PDF
              </a>
            </div>
            <div className="pointer-events-auto mt-6 flex flex-wrap items-center gap-3">
              <span className="pill shadow-xs">
                {touch ? "Tap & hold to reveal" : "Hover to reveal 👀"}
              </span>
              <button
                type="button"
                onClick={() => setShowFace((s) => !s)}
                aria-pressed={showFace}
                className="pill press min-h-11 gap-2 shadow-xs cursor-pointer"
              >
                {showFace ? (
                  <EyeOff className="h-4 w-4 text-red" />
                ) : (
                  <Eye className="h-4 w-4 text-red" />
                )}
                {showFace ? "Hide face" : "Show face"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

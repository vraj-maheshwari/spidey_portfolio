import { useEffect, useRef, useState } from "react";
import { spideyArt } from "@/data/content";

export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const h = document.documentElement;
        const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
        if (ref.current) ref.current.style.transform = `scaleX(${p})`;
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="fixed left-0 top-0 z-[70] h-[3px] w-full origin-left scale-x-0 bg-red-bright"
    />
  );
}

export function Loader() {
  const [gone, setGone] = useState(false);
  const [fade, setFade] = useState(false);
  useEffect(() => {
    const t1 = setTimeout(() => setFade(true), 650);
    const t2 = setTimeout(() => setGone(true), 920);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);
  if (gone) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-0 z-[90] flex flex-col items-center justify-center bg-surface transition-opacity duration-300 ${
        fade ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="relative flex h-28 w-28 items-center justify-center">
        <img
          src={spideyArt.web}
          alt=""
          aria-hidden="true"
          className="h-28 w-28 animate-spin object-contain opacity-30 mix-blend-multiply [animation-duration:8s]"
        />
        <img
          src={spideyArt.badge}
          alt=""
          aria-hidden="true"
          className="absolute h-12 w-12 rounded-xl border-2 border-[#a31515] object-cover shadow-glow"
        />
      </div>
      <p className="eyebrow mt-4">Spinning the web...</p>
      <button
        type="button"
        onClick={() => setGone(true)}
        className="mt-5 min-h-11 cursor-pointer px-4 text-xs font-bold uppercase tracking-widest text-label underline"
      >
        Skip
      </button>
    </div>
  );
}

export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const fine =
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(fine);
    if (!fine) return;
    let x = 0,
      y = 0,
      rx = 0,
      ry = 0,
      raf = 0,
      big = false;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      big = !!(e.target as HTMLElement | null)?.closest("a,button,[role=button],input,textarea");
    };
    const loop = () => {
      rx += (x - rx) * 0.2;
      ry += (y - ry) * 0.2;
      if (dot.current) dot.current.style.transform = `translate3d(${x - 4}px,${y - 4}px,0)`;
      if (ring.current)
        ring.current.style.transform = `translate3d(${rx - 18}px,${ry - 18}px,0) scale(${big ? 1.7 : 1})`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);
  if (!enabled) return null;
  return (
    <>
      <div
        ref={dot}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[100] h-2 w-2 rounded-full bg-red-bright"
      />
      <div
        ref={ring}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[100] h-9 w-9 overflow-hidden rounded-full border border-red/60 transition-[scale] duration-200"
      >
        <img
          src={spideyArt.web}
          alt=""
          className="h-full w-full object-contain opacity-35 mix-blend-multiply"
        />
      </div>
    </>
  );
}

/** Easter egg: type "spidey" or tap the logo 5 times. */
export function EasterEgg() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    let buf = "";
    const key = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t?.closest("input,textarea")) return;
      buf = (buf + e.key.toLowerCase()).slice(-6);
      if (buf === "spidey") setOn(true);
    };
    const trigger = () => setOn(true);
    window.addEventListener("keydown", key);
    window.addEventListener("spidey-egg", trigger);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("spidey-egg", trigger);
    };
  }, []);
  useEffect(() => {
    if (!on) return;
    const t = setTimeout(() => setOn(false), 3200);
    return () => clearTimeout(t);
  }, [on]);
  if (!on) return null;
  const pieces = Array.from({ length: 24 }, (_, i) => i);
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[95] flex items-center justify-center"
      role="alert"
    >
      <img
        src={spideyArt.web}
        alt=""
        className="absolute w-[75vmin] object-contain opacity-40 mix-blend-multiply"
        style={{ animation: "web-burst 1.2s ease-out forwards" }}
      />
      {pieces.map((i) => (
        <img
          key={i}
          src={i % 2 === 0 ? spideyArt.badge : spideyArt.web}
          alt=""
          className="absolute top-0 w-7 rounded-md object-contain shadow-sm"
          style={{
            left: `${(i * 37) % 100}%`,
            ["--dx" as string]: `${((i * 53) % 120) - 60}px`,
            animation: `confetti-fall ${1.8 + (i % 5) * 0.3}s ${(i % 7) * 0.08}s ease-in forwards`,
          }}
        />
      ))}
      <p className="comic rounded-[28px] border-2 border-[#a31515] bg-surface px-7 py-4 text-2xl shadow-card md:text-4xl">
        You found the hidden web!
      </p>
    </div>
  );
}

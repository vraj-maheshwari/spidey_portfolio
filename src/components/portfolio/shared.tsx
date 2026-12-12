import { useEffect, useRef, useState, type ReactNode, type ImgHTMLAttributes } from "react";
import { spideyArt } from "@/data/content";

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

export function SectionHeading({
  eyebrow,
  title,
  id,
  showBadge = true,
}: {
  eyebrow: string;
  title: string;
  id?: string;
  showBadge?: boolean;
}) {
  return (
    <div className="mb-12 text-center">
      <p className="eyebrow mb-2.5 inline-flex items-center justify-center gap-2">
        {showBadge && (
          <img
            src={spideyArt.badge}
            alt=""
            aria-hidden="true"
            className="h-4 w-4 rounded-[3px] object-cover shadow-xs"
          />
        )}
        <span>{eyebrow}</span>
      </p>
      <h2 id={id} className="comic heading-bar text-[clamp(2.2rem,6vw,4.25rem)]">
        {title}
        <span className="text-red-bright">.</span>
      </h2>
    </div>
  );
}

/** Image with a labelled placeholder when the file has not been added yet. */
export function SafeImg({
  label,
  className,
  ...rest
}: ImgHTMLAttributes<HTMLImageElement> & { label: string }) {
  const [failed, setFailed] = useState(false);
  if (failed)
    return (
      <div
        role="img"
        aria-label={rest.alt}
        className={`flex items-center justify-center bg-line p-3 text-center text-[11px] font-bold uppercase tracking-widest text-label ${className ?? ""}`}
      >
        {label}
      </div>
    );
  return (
    <img
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
}

/** Faint radial web drawings behind a section using the reference ink-drawn web asset. */
export function WebBackdrop({ side = "both" }: { side?: "left" | "right" | "both" }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.05]"
    >
      {side !== "right" && (
        <img
          src={spideyArt.web}
          alt=""
          data-parallax="0.12"
          className="absolute -left-40 top-10 w-[520px] object-contain mix-blend-multiply select-none"
        />
      )}
      {side !== "left" && (
        <img
          src={spideyArt.web}
          alt=""
          data-parallax="-0.1"
          className="absolute -right-48 bottom-0 w-[600px] object-contain mix-blend-multiply select-none"
        />
      )}
    </div>
  );
}

export function Section({
  id,
  children,
  className = "",
  labelledBy,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`relative overflow-hidden px-5 py-20 sm:px-8 md:py-28 ${className}`}
    >
      {children}
    </section>
  );
}

/** Count-up when scrolled into view. */
export function Counter({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / 1400);
          setN(value * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  return (
    <span ref={ref}>
      {prefix}
      {n.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export function FilterChips<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <div role="group" aria-label={label} className="mb-10 flex flex-wrap justify-center gap-2">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          aria-pressed={value === o}
          onClick={() => onChange(o)}
          className={`pill press min-h-11 cursor-pointer px-4 ${
            value === o ? "border-[#a31515] bg-[#a31515] text-white hover:border-[#a31515]" : ""
          }`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

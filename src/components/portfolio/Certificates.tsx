import { useCallback, useEffect, useRef, useState } from "react";
import {
  Award,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ShieldCheck,
  X,
} from "lucide-react";
import { certificates, profile, spideyArt, type CertCat, type Certificate } from "@/data/content";
import { FilterChips, Section, SectionHeading, WebBackdrop } from "./shared";

const FILTERS = [
  "All",
  "AI & Data",
  "Programming",
  "Cybersecurity",
  "Remote Sensing (ISRO)",
  "Other",
] as const;
type F = (typeof FILTERS)[number];

/** Shows the real certificate image if present, or a styled comic credential plaque instead of a grey placeholder. */
function CertVisual({
  cert,
  fit = "cover",
  showBadge = false,
  className = "",
}: {
  cert: Certificate;
  fit?: "cover" | "contain";
  showBadge?: boolean;
  className?: string;
}) {
  const [missing, setMissing] = useState(false);

  if (!missing) {
    return (
      <div
        className={`relative overflow-hidden ${fit === "contain" ? "bg-white" : ""} ${className}`}
      >
        <img
          src={cert.image}
          alt={`${cert.name} certificate`}
          loading="lazy"
          decoding="async"
          onError={() => setMissing(true)}
          className={`h-full w-full ${fit === "contain" ? "object-contain p-1.5" : "object-cover"}`}
        />
        {cert.badge && showBadge && (
          <img
            src={cert.badge}
            alt={`${cert.issuer} digital badge`}
            className="absolute right-2.5 bottom-2.5 h-11 w-11 rounded-full border-2 border-ink bg-white p-0.5 shadow-card"
          />
        )}
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${cert.name} credential by ${cert.issuer}`}
      className={`relative flex w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0f1424] via-[#14203e] to-[#2a0a0d] p-5 text-white ${className}`}
    >
      <img
        src={spideyArt.web}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 object-contain invert opacity-15 select-none"
      />
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-red-soft backdrop-blur-xs">
          <ShieldCheck className="h-3.5 w-3.5 text-red-bright" aria-hidden="true" />
          {cert.category}
        </span>
        <img
          src={spideyArt.badge}
          alt=""
          aria-hidden="true"
          className="h-7 w-7 rounded-md object-cover opacity-90 shadow-sm"
        />
      </div>
      <div className="relative z-10 my-auto py-3">
        <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-red-soft">
          {cert.issuer}
        </p>
        <p className="mt-1.5 line-clamp-2 font-display text-lg font-black italic uppercase leading-tight tracking-tight text-white">
          {cert.name}
        </p>
      </div>
      <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-2.5 text-[10px] font-bold uppercase tracking-widest text-white/70">
        <span>Verified Credential</span>
        <span className="text-red-soft">Click to inspect →</span>
      </div>
    </div>
  );
}

export function Certificates() {
  const [f, setF] = useState<F>("All");
  const [idx, setIdx] = useState<number | null>(null);
  const list = certificates.filter((c) => f === "All" || c.category === (f as CertCat));
  const closeBtn = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const touchX = useRef(0);

  const go = useCallback(
    (d: number) => setIdx((i) => (i === null ? i : (i + d + list.length) % list.length)),
    [list.length],
  );
  const close = () => {
    setIdx(null);
    opener.current?.focus();
  };

  useEffect(() => {
    if (idx === null) return;
    closeBtn.current?.focus();
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx === null, go]);

  const cur = idx === null ? undefined : list[idx];

  const fc = profile.featuredCredential;
  const openFeatured = (e: React.MouseEvent<HTMLElement>) => {
    opener.current = e.currentTarget;
    setF("All");
    setIdx(0);
  };

  return (
    <Section id="certificates" labelledBy="cert-title" className="bg-[#f8f9fc]">
      <WebBackdrop side="left" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading eyebrow="Trophy room" title="Certifications" id="cert-title" />

        {/* Featured Anthropic CCDF Certificate & Credly Badge Spotlight */}
        <article
          data-shoot
          className="card-comic sense mb-10 overflow-hidden rounded-[26px] border-2 border-ink bg-white p-5 [box-shadow:8px_8px_0_var(--ink)] sm:p-7"
        >
          <div className="grid items-center gap-6 lg:grid-cols-[auto_1fr_240px]">
            <div className="mx-auto flex flex-col items-center gap-2 lg:mx-0">
              <div className="relative flex h-28 w-28 items-center justify-center rounded-2xl border-2 border-ink bg-[#fdf8f5] p-2 shadow-card sm:h-32 sm:w-32">
                <img
                  src={fc.badgeImage}
                  alt={`${fc.issuer} ${fc.title} badge`}
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#a31515] px-3 py-0.5 text-[10px] font-bold uppercase tracking-widest text-white">
                <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {fc.code} · {fc.status}
              </span>
            </div>

            <div className="min-w-0 text-center lg:text-left">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-red">
                Featured Certification · {fc.issuer}
              </p>
              <h3 className="mt-1 font-display text-2xl font-black italic uppercase tracking-tight text-ink sm:text-3xl">
                {fc.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-body sm:text-base">{fc.summary}</p>
              <p className="mt-2 text-xs font-bold uppercase tracking-wider text-label">
                Issued: {fc.issued} · Expires: {fc.expires}
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-3 lg:justify-start">
                <button
                  type="button"
                  onClick={openFeatured}
                  className="press inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-xl bg-ink px-4 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#a31515]"
                >
                  <Award className="h-4 w-4" aria-hidden="true" />
                  Inspect certificate
                </button>
                <a
                  href={fc.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press inline-flex min-h-10 items-center gap-2 rounded-xl border-2 border-ink bg-surface px-4 text-xs font-bold uppercase tracking-wider text-ink transition-colors hover:border-[#a31515] hover:text-[#a31515]"
                >
                  Verify on Credly
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={openFeatured}
              aria-label={`Inspect ${fc.title} certificate`}
              className="group mx-auto block w-full max-w-[260px] cursor-pointer overflow-hidden rounded-2xl border-2 border-ink bg-[#fbf8f3] shadow-card transition-transform hover:-translate-y-1"
            >
              <img
                src={fc.certImage}
                alt={`${fc.title} certificate preview`}
                className="aspect-[4/3] w-full object-contain p-1.5 transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </button>
          </div>
        </article>

        <FilterChips
          options={FILTERS}
          value={f}
          onChange={(next) => {
            setF(next);
            setIdx(null);
          }}
          label="Filter certificates"
        />
        <ul className="grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-3">
          {list.map((c, i) => (
            <li key={c.name}>
              <button
                type="button"
                onClick={(e) => {
                  opener.current = e.currentTarget;
                  setIdx(i);
                }}
                className="card-comic sense group block w-full cursor-pointer overflow-hidden rounded-[22px] border-2 border-ink text-left [box-shadow:6px_6px_0_var(--ink)]"
              >
                <CertVisual
                  cert={c}
                  fit={c.badge ? "contain" : "cover"}
                  showBadge
                  className="aspect-[4/3] border-b-2 border-ink"
                />
                <div className="p-4">
                  <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-red">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    {c.issuer}
                  </p>
                  <p className="mt-1 font-bold uppercase leading-snug text-ink transition-colors group-hover:text-[#a31515]">
                    {c.name}
                  </p>
                  {c.date && <p className="text-sm text-label">{c.date}</p>}
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {cur && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${cur.name} certificate`}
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
          <div className="relative w-full max-w-3xl rounded-[28px] bg-surface p-4 shadow-card">
            <button
              ref={closeBtn}
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-3 top-3 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-surface text-ink shadow-card hover:text-red"
            >
              <X />
            </button>
            <CertVisual
              key={cur.image}
              cert={cur}
              fit="contain"
              className="aspect-[4/3] rounded-[20px]"
            />
            <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 pt-4">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous certificate"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-navy text-primary-foreground hover:bg-[#a31515]"
              >
                <ChevronLeft />
              </button>
              <div className="min-w-0 text-center">
                <div className="flex items-center justify-center gap-2">
                  {cur.badge && (
                    <img
                      src={cur.badge}
                      alt={`${cur.issuer} badge`}
                      className="h-7 w-7 rounded-full border border-ink/20 bg-white object-contain"
                    />
                  )}
                  <p className="font-bold uppercase text-ink">{cur.name}</p>
                </div>
                <p className="text-sm text-label">
                  {cur.issuer} · {(idx ?? 0) + 1}/{list.length}
                </p>
                {cur.credential && (
                  <a
                    href={cur.credential}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-bold text-red underline"
                  >
                    {cur.credential.includes("credly.com")
                      ? "Verify Credly badge"
                      : "View credential"}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next certificate"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-navy text-primary-foreground hover:bg-[#a31515]"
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

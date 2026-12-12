import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, profile } from "@/data/content";
import { WebCorner } from "@/components/spidey/Svgs";

export function Navbar() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const taps = useRef<number[]>([]);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    firstLink.current?.focus();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", esc);
    };
  }, [open]);

  const logoTap = () => {
    const now = Date.now();
    taps.current = [...taps.current.filter((t) => now - t < 2000), now];
    if (taps.current.length >= 5) {
      taps.current = [];
      window.dispatchEvent(new Event("spidey-egg"));
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b-2 transition-all duration-300 ${
        scrolled
          ? "border-[#a31515]/80 bg-bar/95 backdrop-blur-md shadow-[0_6px_28px_rgba(220,38,38,0.22)]"
          : "border-red bg-bar shadow-[0_6px_24px_-6px_var(--red-bright)]"
      }`}
    >
      <nav
        aria-label="Main"
        className={`mx-auto flex max-w-6xl items-center justify-between px-5 transition-all duration-300 sm:px-8 ${
          scrolled ? "h-14" : "h-16"
        }`}
      >
        <a
          href="#home"
          onClick={logoTap}
          className="group flex shrink-0 items-center whitespace-nowrap font-display text-lg font-black italic uppercase tracking-wide text-primary-foreground [text-shadow:0_0_14px_var(--red-bright)] sm:text-xl xl:text-2xl"
          aria-label={`${profile.name}, back to top`}
        >
          <span className="text-red-bright drop-shadow-[0_0_10px_rgba(220,38,38,0.85)]">
            {profile.firstName.slice(0, 1)}
          </span>
          <span className="transition-colors duration-300 group-hover:text-red-bright">
            {profile.firstName.slice(1)}
          </span>
          <span aria-hidden="true" className="inline-block w-2 sm:w-2.5">
            &nbsp;
          </span>
          <span className="transition-colors duration-300 group-hover:text-red-bright">
            {profile.lastName}
          </span>
          <span className="text-red-bright">.</span>
        </a>
        <ul className="hidden items-center gap-1 lg:flex xl:gap-2">
          {nav.map((n) => {
            const isActive = active === n.id;
            return (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  aria-current={isActive ? "page" : undefined}
                  className={`group relative rounded-lg px-2.5 py-2 text-xs font-bold uppercase tracking-[0.15em] transition-colors duration-300 xl:px-3 ${
                    isActive ? "text-white" : "text-primary-foreground/75 hover:text-white"
                  }`}
                >
                  {n.label}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0.5 left-3 right-3 h-[2px] origin-left bg-red-bright shadow-[0_0_8px_rgba(220,38,38,0.85)] transition-transform duration-300 ease-out ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-xl text-primary-foreground transition-colors hover:text-red-bright lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-14 z-40 bg-bar animate-in slide-in-from-top duration-300 lg:hidden"
      >
        <WebCorner className="pointer-events-none absolute -left-8 -top-8 w-48 invert opacity-15" />
        <WebCorner className="pointer-events-none absolute -bottom-8 -right-8 w-48 rotate-180 invert opacity-15" />
        <ul className="flex h-full flex-col items-center justify-center gap-3">
          {nav.map((n, i) => (
            <li
              key={n.id}
              className="animate-in fade-in slide-in-from-bottom-2 fill-mode-both"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <a
                ref={i === 0 ? firstLink : undefined}
                href={`#${n.id}`}
                onClick={() => setOpen(false)}
                className={`comic block px-6 py-2 text-4xl [text-shadow:3px_3px_0_var(--red)] ${
                  active === n.id ? "text-red-bright" : "text-primary-foreground"
                }`}
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

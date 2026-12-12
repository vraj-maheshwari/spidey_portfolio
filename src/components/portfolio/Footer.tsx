import { ArrowUp } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t-2 border-red bg-bar px-5 py-10 text-center text-primary-foreground/80">
      <a
        href="#home"
        aria-label="Back to top"
        className="press absolute -top-7 left-1/2 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full bg-red text-primary-foreground shadow-glow"
      >
        <span aria-hidden="true" className="absolute -top-8 h-8 w-px bg-red" />
        <ArrowUp />
      </a>
      <p className="comic mt-4 text-lg text-primary-foreground [text-shadow:2px_2px_0_var(--red)]">
        With great code comes great responsibility.
      </p>
      <p className="mt-3 text-sm">
        Designed &amp; built by Vraj Maheshwari · © {new Date().getFullYear()}
      </p>
    </footer>
  );
}

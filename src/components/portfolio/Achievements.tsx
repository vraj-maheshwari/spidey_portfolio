import { ExternalLink } from "lucide-react";
import { achievements } from "@/data/content";
import { Section, SectionHeading, WebBackdrop } from "./shared";

export function Achievements() {
  return (
    <Section labelledBy="ach-title" className="bg-surface/60">
      <WebBackdrop side="right" />
      <div className="relative mx-auto max-w-5xl">
        <SectionHeading eyebrow="Side quests" title="Beyond code" id="ach-title" />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((a) => (
            <li key={a.title} data-shoot className="card-comic sense flex items-center gap-4 p-5">
              <span
                aria-hidden={!a.badge}
                className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-red bg-surface p-1 text-2xl"
              >
                {a.badge ? (
                  <img src={a.badge} alt={a.title} className="h-full w-full object-contain" />
                ) : (
                  a.icon
                )}
              </span>
              <div className="min-w-0">
                <h3 className="font-bold uppercase leading-snug text-ink">{a.title}</h3>
                <p className="text-sm">{a.text}</p>
                {a.href && (
                  <a
                    href={a.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-red underline underline-offset-4 hover:text-ink"
                  >
                    Credly badge <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

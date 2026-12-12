import { Briefcase, GraduationCap } from "lucide-react";
import { education, experience } from "@/data/content";
import { Section, SectionHeading, WebBackdrop } from "./shared";

export function Experience() {
  return (
    <Section id="experience" labelledBy="exp-title" className="bg-[#f8f9fc]">
      <WebBackdrop side="right" />
      <div className="relative z-10 mx-auto max-w-3xl">
        <SectionHeading eyebrow="Mission log" title="Experience" id="exp-title" />
        <ol className="relative ml-3 border-l-2 border-dashed border-ink/20 pl-8">
          {experience.map((e) => (
            <li key={e.role + e.org} data-shoot className="relative mb-8">
              <span
                aria-hidden="true"
                className="absolute -left-[42px] top-7 h-5 w-5 rounded-full border-4 border-surface bg-red-bright shadow-glow"
              />
              <article className="card-comic sense group p-6">
                <p className="eyebrow mb-2 tracking-[0.2em]">{e.period}</p>
                <h3 className="font-display text-xl font-black italic uppercase transition-colors group-hover:text-[#a31515]">
                  {e.role}
                </h3>
                <p className="flex items-center gap-2 font-bold text-ink">
                  <Briefcase className="h-4 w-4 text-red" aria-hidden="true" /> {e.org}
                </p>
                {e.summary && <p className="mt-3">{e.summary}</p>}
                {e.bullets.length > 0 && (
                  <ul className="mt-3 list-disc space-y-1 pl-5 marker:text-red">
                    {e.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </article>
            </li>
          ))}
        </ol>
        <h3 className="comic mb-6 mt-16 text-center text-3xl">
          Education<span className="text-red-bright">.</span>
        </h3>
        <div className="grid gap-4">
          {education.map((ed) => (
            <article key={ed.title} data-shoot className="card-comic sense group flex gap-4 p-6">
              <GraduationCap className="mt-1 h-6 w-6 shrink-0 text-red" aria-hidden="true" />
              <div className="min-w-0">
                <p className="eyebrow mb-1 tracking-[0.2em]">{ed.period}</p>
                <h4 className="font-bold uppercase text-ink transition-colors group-hover:text-[#a31515]">
                  {ed.title}
                </h4>
                <p>{ed.org}</p>
                <p className="mt-1 font-bold text-red">{ed.note}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}

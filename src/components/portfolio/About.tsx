import { useEffect, useRef } from "react";
import { Award, ExternalLink, Sparkles } from "lucide-react";
import { profile, spideyArt } from "@/data/content";
import { Counter, SafeImg, Section } from "./shared";

export function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const webLeftRef = useRef<HTMLDivElement>(null);
  const webRightRef = useRef<HTMLDivElement>(null);
  const photoWrapRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const bioRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let ctx: { revert: () => void } | undefined;

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (cancelled || !sectionRef.current) return;
        gsap.registerPlugin(ScrollTrigger);

        ctx = gsap.context(() => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
              once: true,
            },
          });

          if (webLeftRef.current && webRightRef.current) {
            tl.fromTo(
              [webLeftRef.current, webRightRef.current],
              { y: -380, opacity: 0 },
              { y: 0, opacity: 1, duration: 1.6, ease: "elastic.out(0.8, 0.4)", stagger: 0.25 },
            );
          }
          if (eyebrowRef.current) {
            tl.fromTo(
              eyebrowRef.current,
              { x: -40, opacity: 0, clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" },
              {
                x: 0,
                opacity: 1,
                clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)",
                duration: 0.7,
                ease: "power3.out",
              },
              "-=1.2",
            );
          }
          if (headingRef.current) {
            tl.fromTo(
              headingRef.current,
              { y: 40, opacity: 0, clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)" },
              {
                y: 0,
                opacity: 1,
                clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)",
                duration: 0.7,
                ease: "power3.out",
              },
              "-=0.9",
            );
          }
          if (photoWrapRef.current) {
            tl.fromTo(
              photoWrapRef.current,
              { y: -500, opacity: 0 },
              { y: 0, opacity: 1, duration: 1.6, ease: "elastic.out(0.7, 0.4)" },
              "-=0.8",
            );
          }
          if (bioRef.current) {
            tl.fromTo(
              bioRef.current.children,
              { y: 30, opacity: 0, rotationX: -35 },
              {
                y: 0,
                opacity: 1,
                rotationX: 0,
                duration: 0.8,
                stagger: 0.14,
                ease: "back.out(1.2)",
              },
              "-=1.1",
            );
          }
          if (stackRef.current) {
            tl.fromTo(
              stackRef.current.children,
              { scale: 0.6, opacity: 0, y: 16 },
              { scale: 1, opacity: 1, y: 0, duration: 0.45, stagger: 0.06, ease: "back.out(1.5)" },
              "-=0.7",
            );
          }

          // Continuous ambient motion matching reference
          if (photoWrapRef.current) {
            gsap.to(photoWrapRef.current, {
              rotation: 2.5,
              transformOrigin: "top center",
              yoyo: true,
              repeat: -1,
              duration: 3.2,
              ease: "sine.inOut",
              delay: 1.6,
            });
          }
          gsap.to(".about-web-left", {
            rotation: 360,
            transformOrigin: "center center",
            repeat: -1,
            duration: 70,
            ease: "linear",
          });
          gsap.to(".about-web-right", {
            rotation: -360,
            transformOrigin: "center center",
            repeat: -1,
            duration: 90,
            ease: "linear",
          });
          gsap.to(".about-glow-frame", {
            boxShadow: "0px 15px 35px rgba(163,21,21,0.28)",
            yoyo: true,
            repeat: -1,
            duration: 2,
            ease: "sine.inOut",
          });
        }, sectionRef);
      },
    );

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <Section id="about" labelledBy="about-title" className="bg-[#f8f9fc]">
      <div ref={sectionRef} className="relative mx-auto max-w-6xl">
        {/* Left & Right Hanging Reference Webs */}
        <div
          ref={webLeftRef}
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -left-10 z-0 flex flex-col items-center md:-left-8"
        >
          <div className="h-[200px] w-[1px] bg-gradient-to-b from-transparent to-gray-300 md:h-[280px]" />
          <img
            src={spideyArt.web}
            alt=""
            className="about-web-left -mt-10 h-56 w-56 object-contain opacity-[0.12] mix-blend-multiply select-none md:h-80 md:w-80"
          />
        </div>
        <div
          ref={webRightRef}
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -right-10 z-0 flex flex-col items-center md:-right-8"
        >
          <div className="h-[170px] w-[1px] bg-gradient-to-b from-transparent to-gray-300 md:h-[240px]" />
          <img
            src={spideyArt.web}
            alt=""
            className="about-web-right -mt-10 h-48 w-48 object-contain opacity-[0.12] mix-blend-multiply select-none md:h-72 md:w-72"
          />
        </div>

        <div className="relative z-10 grid items-start gap-12 lg:grid-cols-[1fr_360px] lg:gap-16">
          <div className="order-2 lg:order-1">
            <div className="overflow-hidden">
              <span ref={eyebrowRef} className="eyebrow inline-flex items-center gap-2">
                <img
                  src={spideyArt.badge}
                  alt=""
                  aria-hidden="true"
                  className="h-5 w-5 rounded-[4px] object-cover shadow-xs"
                />
                Behind the mask
              </span>
            </div>
            <div className="mt-2 overflow-hidden py-1">
              <h2
                id="about-title"
                ref={headingRef}
                className="comic text-[clamp(2.4rem,6vw,4.5rem)]"
              >
                {profile.name}
                <span className="text-red-bright">.</span>
              </h2>
            </div>

            <div
              ref={bioRef}
              className="mt-6 flex flex-col gap-5 text-base font-medium leading-relaxed text-body md:text-lg"
              style={{ perspective: "1000px" }}
            >
              {profile.about.map((p) => (
                <p key={p.slice(0, 20)} className="origin-bottom">
                  {p}
                </p>
              ))}
            </div>

            <p className="eyebrow mb-4 mt-8">Primary tech stack</p>
            <ul ref={stackRef} className="flex flex-wrap gap-2.5">
              {profile.primaryStack.map((s, i) => (
                <li
                  key={s}
                  data-bob={i}
                  className="cursor-default rounded-xl border border-[#a31515]/30 bg-white px-4 py-2 text-xs font-bold tracking-wider uppercase text-[#a31515] shadow-xs transition-colors duration-300 hover:border-[#a31515] hover:bg-[#a31515] hover:text-white hover:shadow-[0_8px_20px_rgba(163,21,21,0.28)]"
                >
                  {s}
                </li>
              ))}
            </ul>

            <dl className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {profile.stats.map((s) => (
                <div key={s.label} className="card-comic sense p-5 text-center">
                  <dd className="comic text-4xl text-red">
                    <Counter
                      value={s.value}
                      decimals={s.decimals ?? 0}
                      prefix={s.prefix ?? ""}
                      suffix={s.suffix}
                    />
                  </dd>
                  <dt className="mt-2 text-xs font-bold uppercase tracking-[0.2em] text-label">
                    {s.label}
                  </dt>
                </div>
              ))}
            </dl>

            <div className="card-comic sense mt-8 overflow-hidden p-5 sm:p-6">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                {profile.highlight.image && (
                  <img
                    src={profile.highlight.image}
                    alt={profile.highlight.title}
                    loading="lazy"
                    decoding="async"
                    className="h-28 w-full shrink-0 rounded-2xl border border-line object-cover sm:h-24 sm:w-44"
                  />
                )}
                <div className="flex gap-3">
                  <Sparkles className="mt-1 h-6 w-6 shrink-0 text-red" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-lg font-black italic uppercase">
                      {profile.highlight.title}
                    </h3>
                    <p className="mt-1 text-[15px]">{profile.highlight.text}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card-comic sense mt-5 overflow-hidden p-5 sm:p-6">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <a
                  href="#certificates"
                  className="mx-auto shrink-0 rounded-2xl border border-[#d97757]/40 bg-white p-2 shadow-xs transition-transform hover:scale-105 sm:mx-0"
                >
                  <img
                    src={profile.featuredCredential.badgeImage}
                    alt={`${profile.featuredCredential.issuer} ${profile.featuredCredential.title} badge`}
                    loading="lazy"
                    decoding="async"
                    className="h-24 w-24 object-contain"
                  />
                </a>
                <div className="flex flex-1 gap-3">
                  <Award className="mt-1 h-6 w-6 shrink-0 text-red" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-red">
                      {profile.featuredCredential.issuer} · {profile.featuredCredential.status}
                    </p>
                    <h3 className="mt-0.5 font-display text-lg font-black italic uppercase">
                      {profile.featuredCredential.title} ({profile.featuredCredential.code})
                    </h3>
                    <p className="mt-1 text-[15px]">{profile.featuredCredential.summary}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-wider">
                      <span className="text-label">
                        Issued {profile.featuredCredential.issued} · Expires{" "}
                        {profile.featuredCredential.expires}
                      </span>
                      <a
                        href={profile.featuredCredential.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-red underline decoration-red/50 underline-offset-4 hover:text-ink"
                      >
                        Verify on Credly <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Hanging Profile Photo matching reference PDF page 2 */}
          <div className="relative order-1 mx-auto -mt-20 flex w-full max-w-[360px] justify-center lg:order-2 lg:-mt-28">
            <div ref={photoWrapRef} className="group z-30 flex origin-top flex-col items-center">
              <div
                aria-hidden="true"
                className="h-36 w-[2px] bg-gradient-to-b from-transparent via-[#a31515]/60 to-[#a31515] md:h-52"
              />
              <div className="about-glow-frame relative h-60 w-60 rounded-full border-[6px] border-[#a31515] bg-white p-2 shadow-2xl transition-transform duration-500 group-hover:scale-105 sm:h-72 sm:w-72">
                <SafeImg
                  src={profile.photoBw}
                  alt={`Portrait of ${profile.name}`}
                  label="Portrait photo"
                  width={288}
                  height={288}
                  className="h-full w-full rounded-full object-cover object-top grayscale transition-all duration-700 group-hover:grayscale-0"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Check, Copy, Github, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { profile, socials, spideyArt } from "@/data/content";
import { Section, SectionHeading } from "./shared";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const webRef = useRef<HTMLImageElement>(null);
  const spideyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let ctx: { revert: () => void } | undefined;

    void import("gsap").then(({ gsap }) => {
      if (cancelled || !sectionRef.current) return;
      ctx = gsap.context(() => {
        if (webRef.current) {
          gsap.to(webRef.current, {
            scale: 1.15,
            opacity: 0.06,
            repeat: -1,
            yoyo: true,
            duration: 4.5,
            ease: "sine.inOut",
          });
        }
        if (spideyRef.current) {
          gsap.to(spideyRef.current, {
            rotation: 8,
            transformOrigin: "top center",
            repeat: -1,
            yoyo: true,
            duration: 2.2,
            ease: "sine.inOut",
          });
        }
      }, sectionRef);
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error(`Email: ${profile.email}`);
    }
  };

  const links = [
    { href: socials.email, label: "Email", Icon: Mail },
    { href: socials.phone, label: "Phone", Icon: Phone },
    { href: socials.linkedin, label: "LinkedIn", Icon: Linkedin },
    { href: socials.github, label: "GitHub", Icon: Github },
    { href: socials.instagram, label: "Instagram", Icon: Instagram },
  ];

  return (
    <Section id="contact" labelledBy="contact-title" className="border-t border-line bg-surface">
      <div ref={sectionRef} className="relative mx-auto max-w-4xl">
        {/* Bottom-left pulsing web */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-0 z-0 overflow-hidden"
        >
          <img
            ref={webRef}
            src={spideyArt.web}
            alt=""
            className="h-[460px] w-[460px] -translate-x-1/4 translate-y-1/4 object-contain opacity-[0.04] mix-blend-multiply select-none md:h-[680px] md:w-[680px]"
          />
        </div>

        {/* Large hanging Spider-Man matching reference PDF page 5 */}
        <div
          ref={spideyRef}
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 z-30 hidden origin-top flex-col items-center md:-top-28 md:right-4 sm:flex"
        >
          <div className="h-24 w-[2px] bg-gradient-to-b from-transparent to-gray-400 opacity-60 md:h-32" />
          <img
            src={spideyArt.hang}
            alt=""
            className="-mt-2 h-auto w-32 object-contain drop-shadow-2xl select-none md:w-48"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-2xl">
          <SectionHeading eyebrow="Get in touch" title="Contact" id="contact-title" />
          <p className="-mt-6 mb-10 text-center text-base font-medium text-body md:text-lg">
            Have a project, role or idea? Reach out directly via email, phone, or social links.
          </p>

          <div className="sense rounded-2xl border border-line bg-[#f9fafd]/95 p-6 text-center shadow-card backdrop-blur-xs sm:p-8">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={socials.email}
                data-magnetic
                className="press inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#a31515] px-6 text-xs font-bold uppercase tracking-widest text-white shadow-[0_6px_18px_rgba(163,21,21,0.3)] transition-all duration-300 hover:bg-[#7a0f0f] hover:shadow-[0_8px_24px_rgba(163,21,21,0.45)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email me
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="press inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border border-line bg-white px-5 text-xs font-bold uppercase tracking-wider text-ink shadow-xs transition-colors hover:border-[#a31515] hover:text-[#a31515]"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-online" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                {copied ? "Copied" : "Copy email"}
              </button>
              <a
                href={socials.phone}
                className="press inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-navy px-5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-black"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call me
              </a>
            </div>

            <ul className="mt-7 flex flex-wrap justify-center gap-3">
              {links.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={
                      href.startsWith("mailto") || href.startsWith("tel") ? undefined : "_blank"
                    }
                    rel={
                      href.startsWith("mailto") || href.startsWith("tel")
                        ? undefined
                        : "noopener noreferrer"
                    }
                    aria-label={label}
                    title={label}
                    className="press flex h-12 w-12 items-center justify-center rounded-[14px] border border-line bg-surface text-ink shadow-card transition-colors hover:border-[#a31515] hover:text-[#a31515]"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                </li>
              ))}
            </ul>

            <p className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center text-sm">
              <a
                href={socials.email}
                className="font-bold text-ink underline decoration-red underline-offset-4"
              >
                {profile.email}
              </a>
              <span aria-hidden="true" className="text-label">
                ·
              </span>
              <a
                href={socials.phone}
                className="font-bold text-ink underline decoration-red underline-offset-4"
              >
                {profile.phone}
              </a>
            </p>
            <p className="mt-2 flex items-center justify-center gap-1.5 text-sm text-label">
              <MapPin className="h-4 w-4" aria-hidden="true" /> {profile.location}
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}

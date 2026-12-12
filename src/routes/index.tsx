import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { Marquee } from "@/components/portfolio/Marquee";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Experience } from "@/components/portfolio/Experience";
import { Projects } from "@/components/portfolio/Projects";
import { Certificates } from "@/components/portfolio/Certificates";
import { Achievements } from "@/components/portfolio/Achievements";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { Motion } from "@/components/portfolio/Motion";
import { CustomCursor, EasterEgg, Loader, ScrollProgress } from "@/components/portfolio/Effects";
import { profile, socials } from "@/data/content";

const TITLE = "Vraj Maheshwari - Software Developer | Generative AI & Full-Stack";
const DESC =
  "Portfolio of Vraj Maheshwari, a software developer in Generative AI and full-stack web: AI chatbots, computer vision, secure and scalable apps.";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      {
        name: "keywords",
        content:
          "Vraj Maheshwari, Associate Software Engineer, Generative AI, RAG, MCP, Claude Certified Developer, Voice AI, ElevenLabs, AI Observability, Python, Laravel, React, TypeScript, AWS, Gujarat",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Vraj Maheshwari",
          jobTitle: "Associate Software Engineer – Generative AI",
          email: socials.email,
          telephone: profile.phone,
          alumniOf: { "@type": "CollegeOrUniversity", name: "Anand Agricultural University" },
          address: { "@type": "PostalAddress", addressRegion: "Gujarat", addressCountry: "IN" },
          sameAs: [
            socials.linkedin,
            socials.github,
            socials.instagram,
            profile.featuredCredential.credentialUrl,
          ],
        }),
      },
    ],
  }),
});

function Index() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[100] rounded-lg bg-red px-4 py-2 font-bold text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Loader />
      <ScrollProgress />
      <CustomCursor />
      <EasterEgg />
      <Motion />
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certificates />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

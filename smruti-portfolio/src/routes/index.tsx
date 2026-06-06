import { createFileRoute } from "@tanstack/react-router";
import { Loader } from "@/components/portfolio/Loader";
import { ScrollProgress } from "@/components/portfolio/ScrollProgress";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { Stats } from "@/components/portfolio/Stats";
import { About } from "@/components/portfolio/About";
import { Services } from "@/components/portfolio/Services";
import { Skills } from "@/components/portfolio/Skills";
import { Experience } from "@/components/portfolio/Experience";
import { Projects } from "@/components/portfolio/Projects";
import { Certifications } from "@/components/portfolio/Certifications";
import { Education } from "@/components/portfolio/Education";
import { GitHubStats } from "@/components/portfolio/GitHubStats";
import { LinkedInCard } from "@/components/portfolio/LinkedInCard";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { BackToTop } from "@/components/portfolio/BackToTop";
import { Background } from "@/components/portfolio/Background";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Smruti Ranjan Sahoo — Java Full Stack Developer" },
      {
        name: "description",
        content:
          "Portfolio of Smruti Ranjan Sahoo — Java Full Stack Developer skilled in Spring Boot, React.js, MySQL, and modern web technologies.",
      },
      { property: "og:title", content: "Smruti Ranjan Sahoo — Java Full Stack Developer" },
      {
        property: "og:description",
        content:
          "MCA Student building scalable applications with Java, Spring Boot, React.js, and SQL.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "keywords",
        content:
          "Smruti Ranjan Sahoo, Java Full Stack Developer, Spring Boot, React.js, MCA, Portfolio, Software Engineer",
      },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Smruti Ranjan Sahoo",
          jobTitle: "Java Full Stack Developer",
          email: "mailto:smruti12.raja@gmail.com",
          telephone: "+91 8984504181",
          url: "https://github.com/Smrutiranjan2024",
          sameAs: [
            "https://github.com/Smrutiranjan2024",
            "https://linkedin.com/in/smruti-ranjan-sahoo-9b16a1278",
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Background />
      <Loader />
      <ScrollProgress />
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Stats />
        <About />
        <Services />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Education />
        <GitHubStats />
        <LinkedInCard />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}

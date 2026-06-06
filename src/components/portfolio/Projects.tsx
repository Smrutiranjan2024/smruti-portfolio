import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section, SectionHeading } from "./Section";
import { projects } from "./data";
import { FaGithub, FaExternalLinkAlt, FaFolderOpen } from "react-icons/fa";

const filters = ["All", "Full Stack", "Frontend"];

export function Projects() {
  const [filter, setFilter] = useState("All");

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="04 — Projects"
        title="Featured Projects"
        subtitle="Selected works showcasing my full stack capabilities."
      />

      <div
        role="toolbar"
        aria-label="Filter projects by category"
        className="flex justify-center gap-2 mb-10 flex-wrap"
      >
        {filters.map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={active}
              aria-label={`Show ${f} projects`}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all min-h-11 ${
                active
                  ? "bg-gradient-primary text-primary-foreground glow-cyan"
                  : "glass hover:border-cyan/40"
              }`}
            >
              {f}
            </button>
          );
        })}
      </div>


      <div className="grid md:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout">
          {visible.map((p, i) => (
            <motion.article
              key={p.title}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              aria-labelledby={`project-${i}-title`}
              aria-describedby={`project-${i}-desc`}
              className="group glass-strong rounded-3xl overflow-hidden hover:border-cyan/40 hover:glow-blue transition-all duration-300 flex flex-col"
            >
              {p.image && (
                <div className="relative h-44 overflow-hidden border-b border-border">
                  <img
                    src={p.image}
                    alt={`${p.title} preview`}
                    loading="lazy"
                    width={1024}
                    height={640}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" aria-hidden="true" />
                  <span className="absolute top-3 right-3 text-xs font-mono px-3 py-1 rounded-full glass-strong">
                    <span className="sr-only">Category: </span>{p.category}
                  </span>
                </div>
              )}
              <div className="p-7 flex-1 flex flex-col">
              <div className="flex items-start justify-between mb-5">
                <div className="p-3 rounded-2xl bg-gradient-primary glow-cyan" aria-hidden="true">
                  <FaFolderOpen className="text-primary-foreground" size={22} />
                </div>
                {!p.image && (
                  <span className="text-xs font-mono px-3 py-1 rounded-full glass">
                    <span className="sr-only">Category: </span>{p.category}
                  </span>
                )}
              </div>

              <h3 id={`project-${i}-title`} className="text-2xl font-bold mb-2 group-hover:text-cyan transition-colors">
                {p.title}
              </h3>
              <p id={`project-${i}-desc`} className="text-muted-foreground mb-5">{p.description}</p>

              <div className="mb-5">
                <h4 className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Features</h4>
                <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-muted-foreground">
                      <span className="w-1 h-1 rounded-full bg-cyan" aria-hidden="true" /> {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 mb-6" aria-label={`${p.title} tech stack`}>
                {p.stack.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-mono px-2.5 py-1 rounded-md bg-secondary/60 border border-border text-cyan"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex gap-3">
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`View ${p.title} source code on GitHub (opens in new tab)`}
                  className="flex-1 inline-flex items-center justify-center gap-2 glass px-4 py-2.5 rounded-xl text-sm font-medium hover:border-cyan/40 min-h-11"
                >
                  <FaGithub aria-hidden="true" /> GitHub
                </a>
                <a
                  href={p.demo}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`Open ${p.title} live demo (opens in new tab)`}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-gradient-primary text-primary-foreground px-4 py-2.5 rounded-xl text-sm font-medium hover:scale-105 transition-transform min-h-11"
                >
                  <FaExternalLinkAlt size={12} aria-hidden="true" /> Live Demo
                </a>
              </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

    </Section>
  );
}

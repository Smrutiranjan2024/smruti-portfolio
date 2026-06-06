import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export function SectionHeading({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: reduceMotion ? 0 : 0.6 }}
      className="text-center max-w-2xl mx-auto mb-14"
    >
      <span className="inline-block text-xs uppercase tracking-[0.25em] text-cyan font-mono mb-3">
        {eyebrow}
      </span>
      <h2 className="text-4xl md:text-5xl font-bold mb-4">
        <span className="text-gradient">{title}</span>
      </h2>
      {subtitle && <p className="text-muted-foreground">{subtitle}</p>}
    </motion.div>
  );
}

export function Section({ id, children, className = "", ariaLabel }: { id: string; children: ReactNode; className?: string; ariaLabel?: string }) {
  return (
    <section
      id={id}
      aria-label={ariaLabel ?? id.charAt(0).toUpperCase() + id.slice(1)}
      className={`relative section-padding ${className}`}
    >
      <div className="mx-auto max-w-7xl px-6">{children}</div>
    </section>
  );
}

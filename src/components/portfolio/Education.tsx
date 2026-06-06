import { motion } from "framer-motion";
import { Section, SectionHeading } from "./Section";
import { education } from "./data";
import { FaGraduationCap } from "react-icons/fa";

export function Education() {
  return (
    <Section id="education">
      <SectionHeading eyebrow="06 — Education" title="Education" />

      <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {education.map((e, i) => (
          <motion.div
            key={e.degree}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="glass-strong rounded-3xl p-7 hover:border-cyan/40 transition-colors"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-2xl bg-gradient-primary glow-cyan flex-shrink-0">
                <FaGraduationCap className="text-primary-foreground" size={22} />
              </div>
              <div>
                <span className="text-xs font-mono text-cyan">{e.period}</span>
                <h3 className="font-bold text-lg mt-1 leading-snug">{e.degree}</h3>
                <p className="text-sm text-muted-foreground mt-1">{e.school}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

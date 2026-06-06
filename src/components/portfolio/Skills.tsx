import { motion } from "framer-motion";
import { Section, SectionHeading } from "./Section";
import { skillGroups } from "./data";

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="02 — Skills"
        title="Tech Stack & Tools"
        subtitle="The technologies I work with day-to-day."
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillGroups.map((group, gi) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: gi * 0.08 }}
            className="glass-strong rounded-3xl p-6 hover:border-cyan/40 hover:glow-cyan transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-5 pb-4 border-b border-border">
              <div className="p-2.5 rounded-xl bg-gradient-primary glow-cyan">
                <group.icon size={20} className="text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold">{group.title}</h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {group.skills.map((s, i) => (
                <motion.div
                  key={s.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  whileHover={{ y: -3, scale: 1.05 }}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-secondary/60 border border-border text-sm"
                >
                  <s.icon size={16} style={{ color: s.color }} />
                  <span>{s.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

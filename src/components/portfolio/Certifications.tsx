import { motion } from "framer-motion";
import { Section, SectionHeading } from "./Section";
import { certifications } from "./data";
import { FaCertificate } from "react-icons/fa";

export function Certifications() {
  return (
    <Section id="certifications">
      <SectionHeading eyebrow="05 — Certifications" title="Certifications" />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {certifications.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -6 }}
            className="relative glass-strong rounded-3xl p-6 overflow-hidden hover:border-cyan/40 transition-colors"
          >
            <div className={`absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br ${c.color} opacity-20 blur-2xl`} />
            <div className="relative">
              <div className="p-3 inline-flex rounded-2xl bg-gradient-primary glow-cyan mb-4">
                <FaCertificate className="text-primary-foreground" size={20} />
              </div>
              <h3 className="font-bold text-base leading-snug mb-2">{c.title}</h3>
              <p className="text-xs text-muted-foreground">{c.issuer}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

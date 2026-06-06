import { motion } from "framer-motion";
import { Section, SectionHeading } from "./Section";
import { FaLinkedin, FaArrowRight } from "react-icons/fa";

export function LinkedInCard() {
  return (
    <Section id="connect">
      <SectionHeading eyebrow="Network" title="Let's Connect on LinkedIn" />
      <motion.a
        href="https://www.linkedin.com/in/smruti-ranjan-sahoo-9b16a1278/"
        target="_blank"
        rel="noreferrer noopener"
        aria-label="Connect with Smruti Ranjan Sahoo on LinkedIn (opens in new tab)"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        whileHover={{ scale: 1.01 }}
        className="block glass-strong rounded-3xl p-8 md:p-10 group hover:border-cyan/50 transition-all glow-blue"
      >
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center glow-cyan shrink-0">
            <FaLinkedin className="text-primary-foreground" size={32} aria-hidden="true" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl md:text-2xl font-bold mb-2">Smruti Ranjan Sahoo</h3>
            <p className="text-muted-foreground mb-1">Java Full Stack Developer · MCA Student</p>
            <p className="text-sm text-muted-foreground">Open to opportunities · Bhubaneswar, India</p>
          </div>
          <div className="inline-flex items-center gap-2 bg-gradient-primary text-primary-foreground px-5 py-3 rounded-xl font-medium group-hover:scale-105 transition-transform min-h-11">
            Connect <FaArrowRight aria-hidden="true" />
          </div>
        </div>
      </motion.a>
    </Section>
  );
}

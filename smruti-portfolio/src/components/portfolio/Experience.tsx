import { motion } from "framer-motion";
import { Section, SectionHeading } from "./Section";
import { FaBriefcase, FaCheckCircle } from "react-icons/fa";

const responsibilities = [
  "Developed optimized SQL queries.",
  "Assisted in data analysis and reporting.",
  "Worked with Databricks.",
  "Learned Snowflake architecture.",
  "Improved database performance and query efficiency.",
];

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeading eyebrow="03 — Experience" title="Work Experience" />

      <div className="max-w-3xl mx-auto relative">
        <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-cyan via-blue to-transparent" />

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative pl-14"
        >
          <div className="absolute left-0 top-1.5 p-2 rounded-xl bg-gradient-primary glow-cyan">
            <FaBriefcase className="text-primary-foreground" />
          </div>

          <div className="glass-strong rounded-3xl p-8">
            <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
              <div>
                <h3 className="text-2xl font-bold">Data Intern</h3>
                <p className="text-cyan font-medium">Scalable Systems Pvt Ltd</p>
              </div>
              <span className="text-xs font-mono px-3 py-1.5 rounded-full glass border-cyan/30">
                May 2025 – Nov 2025
              </span>
            </div>

            <ul className="space-y-3 mt-5">
              {responsibilities.map((r, i) => (
                <motion.li
                  key={r}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex gap-3 text-muted-foreground"
                >
                  <FaCheckCircle className="text-cyan flex-shrink-0 mt-1" size={14} />
                  <span>{r}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

import { motion } from "framer-motion";
import { Section, SectionHeading } from "./Section";
import { FaGraduationCap, FaCode, FaServer, FaRocket, FaDownload } from "react-icons/fa";
import avatar from "@/assets/profile-avatar.jpg";

const stats = [
  { icon: FaGraduationCap, label: "MCA Student", value: "GITAM" },
  { icon: FaCode, label: "Projects", value: "8+" },
  { icon: FaServer, label: "Stack", value: "Full Stack" },
  { icon: FaRocket, label: "Focus", value: "Scalable Apps" },
];

export function About() {
  return (
    <Section id="about">
      <SectionHeading eyebrow="01 — About" title="About Me" />

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-4 flex justify-center"
        >
          <div className="relative">
            <div className="absolute -inset-2 rounded-full bg-gradient-primary opacity-60 blur-2xl animate-pulse" aria-hidden="true" />
            <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-cyan via-blue to-primary" aria-hidden="true" />
            <img
              src={avatar}
              alt="Smruti Ranjan Sahoo"
              width={320}
              height={320}
              loading="lazy"
              className="relative w-56 h-56 md:w-72 md:h-72 rounded-full object-cover border-4 border-background"
            />
            <span className="absolute bottom-2 right-2 z-10 inline-flex items-center gap-1.5 glass-strong text-xs px-3 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" aria-hidden="true" />
              Open to Work
            </span>
          </div>
        </motion.div>

        {/* Bio */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-8 glass-strong rounded-3xl p-8 md:p-10"
        >
          <p className="text-lg leading-relaxed text-muted-foreground mb-4">
            Computer Science graduate pursuing <span className="text-foreground font-medium">MCA at GITAM</span> with
            expertise in <span className="text-cyan">Java</span>, Spring Boot, React.js and Full Stack Web
            Development.
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground mb-4">
            Experienced in building responsive web applications using{" "}
            <span className="text-cyan">React.js</span>, <span className="text-cyan">Spring Boot</span>,{" "}
            <span className="text-cyan">MySQL</span>, and <span className="text-cyan">RESTful APIs</span>.
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground mb-6">
            Passionate about learning modern technologies and developing scalable, user-friendly solutions
            that solve real-world problems.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            {stats.map((s) => (
              <div key={s.label} className="glass rounded-xl p-3">
                <s.icon className="text-cyan mb-1" size={18} aria-hidden="true" />
                <div className="text-[11px] text-muted-foreground">{s.label}</div>
                <div className="text-sm font-semibold">{s.value}</div>
              </div>
            ))}
          </div>

          <a
            href="/resume.pdf"
            download
            aria-label="Download résumé as PDF"
            className="inline-flex items-center gap-2 bg-gradient-primary text-primary-foreground px-5 py-3 rounded-xl font-medium glow-cyan hover:scale-105 transition-transform min-h-11"
          >
            <FaDownload aria-hidden="true" /> Download Resume
          </a>
        </motion.div>
      </div>
    </Section>
  );
}

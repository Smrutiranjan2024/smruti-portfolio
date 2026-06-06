import { motion } from "framer-motion";
import { Section, SectionHeading } from "./Section";

const USER = "Smrutiranjan2024";

const cards = [
  {
    title: "GitHub Stats",
    src: `https://github-readme-stats.vercel.app/api?username=${USER}&show_icons=true&theme=tokyonight&hide_border=true&bg_color=00000000&title_color=22d3ee&icon_color=22d3ee&text_color=cbd5e1`,
    alt: "GitHub statistics",
  },
  {
    title: "Top Languages",
    src: `https://github-readme-stats.vercel.app/api/top-langs/?username=${USER}&layout=compact&theme=tokyonight&hide_border=true&bg_color=00000000&title_color=22d3ee&text_color=cbd5e1`,
    alt: "Most used languages",
  },
  {
    title: "GitHub Streak",
    src: `https://streak-stats.demolab.com?user=${USER}&theme=tokyonight&hide_border=true&background=00000000&ring=22d3ee&fire=22d3ee&currStreakLabel=22d3ee`,
    alt: "GitHub contribution streak",
  },
];

export function GitHubStats() {
  return (
    <Section id="github">
      <SectionHeading
        eyebrow="07 — GitHub"
        title="GitHub Activity"
        subtitle="Live snapshot of my open-source activity and contributions."
      />

      <div className="grid md:grid-cols-2 gap-6">
        {cards.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className={`glass-strong rounded-3xl p-6 hover:border-cyan/40 transition-colors flex items-center justify-center ${
              i === 2 ? "md:col-span-2" : ""
            }`}
          >
            <img src={c.src} alt={c.alt} loading="lazy" className="max-w-full h-auto" />
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

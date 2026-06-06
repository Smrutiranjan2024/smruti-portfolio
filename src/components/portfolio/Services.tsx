import { motion } from "framer-motion";
import { Section, SectionHeading } from "./Section";
import { FaServer, FaCode, FaDatabase, FaShieldAlt } from "react-icons/fa";

const services = [
  {
    icon: FaServer,
    title: "Backend Development",
    text: "Scalable backend applications using Java, Spring Boot, Hibernate and clean MVC architecture.",
  },
  {
    icon: FaCode,
    title: "Frontend Development",
    text: "Responsive, interactive interfaces with React.js, modern CSS, and accessibility-first design.",
  },
  {
    icon: FaDatabase,
    title: "Database Management",
    text: "Designing and optimizing MySQL, MongoDB and Oracle schemas, queries and PL/SQL.",
  },
  {
    icon: FaShieldAlt,
    title: "Secure REST APIs",
    text: "JWT auth, Spring Security, RBAC and well-tested REST endpoints for production apps.",
  },
];

export function Services() {
  return (
    <Section id="services">
      <SectionHeading eyebrow="What I Do" title="Services" subtitle="Full-stack engineering across the modern web." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {services.map((s, i) => (
          <motion.article
            key={s.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            whileHover={{ y: -6 }}
            className="glass rounded-2xl p-6 group hover:border-cyan/40 transition-colors"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-4 glow-cyan group-hover:scale-110 transition-transform">
              <s.icon className="text-primary-foreground" size={20} aria-hidden="true" />
            </div>
            <h3 className="font-semibold text-lg mb-2">{s.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{s.text}</p>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}

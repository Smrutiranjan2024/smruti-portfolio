import { motion, useInView, useMotionValue, useTransform, animate, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { FaGraduationCap, FaProjectDiagram, FaLayerGroup, FaBriefcase } from "react-icons/fa";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.round(v).toString() + suffix);

  useEffect(() => {
    if (!inView) return;
    if (reduce) { mv.set(to); return; }
    const controls = animate(mv, to, { duration: 1.4, ease: "easeOut" });
    return controls.stop;
  }, [inView, to, mv, reduce, suffix]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
}

const items = [
  { icon: FaGraduationCap, label: "MCA Student", value: "GITAM", isText: true },
  { icon: FaProjectDiagram, label: "Projects Built", num: 8, suffix: "+" },
  { icon: FaLayerGroup, label: "Technologies", num: 15, suffix: "+" },
  { icon: FaBriefcase, label: "Internship", value: "Data Intern", isText: true },
];

export function Stats() {
  return (
    <section aria-label="Quick stats" className="relative mx-auto max-w-7xl px-6 -mt-10 mb-12">
      <div className="glass-strong rounded-3xl p-6 md:p-8 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {items.map((it, i) => (
          <motion.div
            key={it.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="text-center"
          >
            <it.icon className="mx-auto text-cyan mb-2" size={24} aria-hidden="true" />
            <div className="text-2xl md:text-3xl font-bold text-gradient">
              {it.isText ? it.value : <Counter to={it.num!} suffix={it.suffix} />}
            </div>
            <div className="text-xs md:text-sm text-muted-foreground mt-1">{it.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { FiDownload, FiMail, FiArrowDown } from "react-icons/fi";
import { FaGithub, FaLinkedin, FaCode } from "react-icons/fa";
import { SiSpringboot, SiReact, SiMysql } from "react-icons/si";
import heroBg from "@/assets/hero-workspace.jpg";

const roles = ["Java Full Stack Developer", "Spring Boot Engineer", "React.js Developer", "SQL Developer"];

function useTyping(words: string[], speed = 80, pause = 1600) {
  const [text, setText] = useState("");
  const [idx, setIdx] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = words[idx];
    const t = setTimeout(() => {
      if (!del) {
        const next = word.slice(0, text.length + 1);
        setText(next);
        if (next === word) setTimeout(() => setDel(true), pause);
      } else {
        const next = word.slice(0, text.length - 1);
        setText(next);
        if (next === "") {
          setDel(false);
          setIdx((idx + 1) % words.length);
        }
      }
    }, del ? speed / 2 : speed);
    return () => clearTimeout(t);
  }, [text, del, idx, words, speed, pause]);

  return text;
}

export function Hero() {
  const typed = useTyping(roles);
  const reduceMotion = useReducedMotion();

  return (
    <section id="home" aria-labelledby="hero-heading" className="relative min-h-screen hero-bg overflow-hidden flex items-center pt-24">
      <div
        className="absolute inset-0 opacity-20 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 grid-pattern opacity-30" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-6 w-full grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.8 }}
        >
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduceMotion ? 0 : 0.2 }}
            className="inline-flex items-center gap-2 glass px-4 py-1.5 rounded-full text-xs text-muted-foreground mb-6"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              {!reduceMotion && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
            </span>
            Available for opportunities
          </motion.div>

          <h1 id="hero-heading" className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] mb-4">
            Hi, I'm{" "}
            <span className="text-gradient">Smruti Ranjan</span>
            <br />
            Sahoo
          </h1>


          <div className="text-xl md:text-2xl font-mono mb-4 min-h-[2rem]">
            <span className="text-muted-foreground">{">"} </span>
            <span className="cursor-blink text-cyan">{typed}</span>
          </div>

          <p className="text-base md:text-lg text-muted-foreground mb-2">
            MCA Student · Spring Boot · React.js · SQL Developer
          </p>
          <p className="text-muted-foreground max-w-xl mb-8 leading-relaxed">
            Passionate Full Stack Developer skilled in Java, Spring Boot, React.js, MySQL, and modern
            web technologies. Building scalable and user-friendly applications.
          </p>

          <div className="flex flex-wrap gap-3 mb-8">
            <a
              href="/resume.pdf"
              download
              aria-label="Download résumé as PDF"
              className="inline-flex items-center gap-2 bg-gradient-primary text-primary-foreground px-6 py-3 rounded-xl font-medium glow-cyan hover:scale-105 transition-transform min-h-11"
            >
              <FiDownload aria-hidden="true" /> Download Resume
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 glass px-6 py-3 rounded-xl font-medium hover:border-cyan/40 transition-colors min-h-11"
            >
              <FaCode aria-hidden="true" /> View Projects
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 glass px-6 py-3 rounded-xl font-medium hover:border-cyan/40 transition-colors min-h-11"
            >
              <FiMail aria-hidden="true" /> Contact Me
            </a>
          </div>

          <ul className="flex items-center gap-4 list-none m-0 p-0" aria-label="Social links">
            <li>
              <a
                href="https://github.com/Smrutiranjan2024"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Visit GitHub profile (opens in new tab)"
                className="p-3 glass rounded-xl hover:text-cyan transition-colors inline-flex min-h-11 min-w-11 items-center justify-center"
              >
                <FaGithub size={18} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href="https://linkedin.com/in/smruti-ranjan-sahoo-9b16a1278"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Open LinkedIn profile (opens in new tab)"
                className="p-3 glass rounded-xl hover:text-cyan transition-colors inline-flex min-h-11 min-w-11 items-center justify-center"
              >
                <FaLinkedin size={18} aria-hidden="true" />
              </a>
            </li>
          </ul>

        </motion.div>

        {/* Animated coding illustration — decorative */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduceMotion ? 0 : 1, delay: reduceMotion ? 0 : 0.3 }}
          className="relative hidden lg:block"
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-gradient-primary rounded-3xl blur-3xl opacity-30" />
          <div className={`relative glass-strong rounded-3xl p-6 glow-blue ${reduceMotion ? "" : "float"}`}>
            <div className="flex items-center gap-2 pb-4 border-b border-border">
              <span className="w-3 h-3 rounded-full bg-red-500/70" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <span className="w-3 h-3 rounded-full bg-green-500/70" />
              <span className="ml-2 text-xs text-muted-foreground font-mono">Developer.java</span>
            </div>
            <pre className="text-xs md:text-sm font-mono mt-4 leading-relaxed">
<span className="text-purple-400">public class</span> <span className="text-cyan">Developer</span> {"{"}
{"\n  "}<span className="text-purple-400">String</span> name = <span className="text-green-400">"Smruti"</span>;
{"\n  "}<span className="text-purple-400">String</span> role = <span className="text-green-400">"Java FS Dev"</span>;
{"\n  "}<span className="text-purple-400">String[]</span> stack = {"{"}
{"\n    "}<span className="text-green-400">"Spring Boot"</span>,
{"\n    "}<span className="text-green-400">"React.js"</span>,
{"\n    "}<span className="text-green-400">"MySQL"</span>,
{"\n    "}<span className="text-green-400">"REST APIs"</span>
{"\n  "}{"}"};
{"\n\n  "}<span className="text-purple-400">void</span> <span className="text-yellow-400">build</span>() {"{"}
{"\n    "}<span className="text-cyan">solve</span>(<span className="text-green-400">"problems"</span>);
{"\n  "}{"}"}
{"\n}"}
            </pre>

            <div className={`absolute -top-6 -right-6 glass-strong p-3 rounded-2xl glow-cyan ${reduceMotion ? "" : "float"}`} style={{ animationDelay: "1s" }}>
              <SiSpringboot size={28} color="#6db33f" />
            </div>
            <div className={`absolute -bottom-6 -left-6 glass-strong p-3 rounded-2xl glow-cyan ${reduceMotion ? "" : "float"}`} style={{ animationDelay: "2s" }}>
              <SiReact size={28} color="#61dafb" />
            </div>
            <div className={`absolute top-1/2 -right-10 glass-strong p-3 rounded-2xl glow-cyan ${reduceMotion ? "" : "float"}`} style={{ animationDelay: "3s" }}>
              <SiMysql size={28} color="#22d3ee" />
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
        transition={reduceMotion ? undefined : { repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-cyan p-2 rounded-md"
        aria-label="Scroll down to About section"
      >
        <FiArrowDown size={22} aria-hidden="true" />
      </motion.a>
    </section>
  );
}


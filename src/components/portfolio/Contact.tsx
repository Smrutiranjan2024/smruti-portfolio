import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Section, SectionHeading } from "./Section";
import { FiMail, FiPhone, FiSend, FiCheckCircle } from "react-icons/fi";
import { FaLinkedin, FaGithub } from "react-icons/fa";

const contactInfo = [
  { icon: FiMail, label: "Email", value: "smruti12.raja@gmail.com", href: "mailto:smruti12.raja@gmail.com", aria: "Send email to smruti12.raja@gmail.com" },
  { icon: FiPhone, label: "Phone", value: "+91 8984504181", href: "tel:+918984504181", aria: "Call +91 8984504181" },
  { icon: FaLinkedin, label: "LinkedIn", value: "smruti-ranjan-sahoo", href: "https://linkedin.com/in/smruti-ranjan-sahoo-9b16a1278", aria: "Open LinkedIn profile in a new tab" },
  { icon: FaGithub, label: "GitHub", value: "Smrutiranjan2024", href: "https://github.com/Smrutiranjan2024", aria: "Open GitHub profile in a new tab" },
];

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const reduceMotion = useReducedMotion();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSent(false);
    if (form.name.trim().length < 2) return setError("Please enter your name (at least 2 characters).");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return setError("Please enter a valid email address.");
    if (form.message.trim().length < 10) return setError("Message must be at least 10 characters.");

    const body = encodeURIComponent(`Hi Smruti,\n\n${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:smruti12.raja@gmail.com?subject=${encodeURIComponent("Portfolio contact from " + form.name)}&body=${body}`;
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <Section id="contact">
      <SectionHeading
        eyebrow="08 — Contact"
        title="Let's Build Something"
        subtitle="Open to opportunities, collaborations, and a good chat about code."
      />

      <div className="grid lg:grid-cols-5 gap-6">
        <ul className="lg:col-span-2 space-y-4 list-none m-0 p-0">
          {contactInfo.map((c, i) => (
            <li key={c.label}>
              <motion.a
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={c.href.startsWith("http") ? "noreferrer noopener" : undefined}
                aria-label={c.aria}
                initial={reduceMotion ? false : { opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: reduceMotion ? 0 : i * 0.08 }}
                className="flex items-center gap-4 glass-strong rounded-2xl p-5 hover:border-cyan/40 hover:glow-cyan transition-all group"
              >
                <div className="p-3 rounded-xl bg-gradient-primary glow-cyan" aria-hidden="true">
                  <c.icon className="text-primary-foreground" size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">{c.label}</p>
                  <p className="font-medium truncate group-hover:text-cyan transition-colors">{c.value}</p>
                </div>
              </motion.a>
            </li>
          ))}
        </ul>

        <motion.form
          onSubmit={onSubmit}
          noValidate
          aria-label="Contact form"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-3 glass-strong rounded-3xl p-7 space-y-5"
        >
          <div>
            <label htmlFor="contact-name" className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">
              Name <span className="text-cyan" aria-hidden="true">*</span>
            </label>
            <input
              id="contact-name"
              type="text"
              maxLength={100}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              aria-required="true"
              autoComplete="name"
              className="w-full bg-input/60 border border-border rounded-xl px-4 py-3 outline-none focus-visible:border-cyan transition-colors"
              placeholder="Your name"
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">
              Email <span className="text-cyan" aria-hidden="true">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              maxLength={255}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
              aria-required="true"
              autoComplete="email"
              className="w-full bg-input/60 border border-border rounded-xl px-4 py-3 outline-none focus-visible:border-cyan transition-colors"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label htmlFor="contact-message" className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">
              Message <span className="text-cyan" aria-hidden="true">*</span>
            </label>
            <textarea
              id="contact-message"
              rows={5}
              maxLength={1000}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              required
              aria-required="true"
              aria-describedby={error ? "contact-error" : undefined}
              className="w-full bg-input/60 border border-border rounded-xl px-4 py-3 outline-none focus-visible:border-cyan transition-colors resize-none"
              placeholder="Tell me about your project..."
            />
          </div>

          <div id="contact-error" role="alert" aria-live="assertive" className="min-h-5">
            {error && <p className="text-sm text-destructive">{error}</p>}
          </div>
          <div role="status" aria-live="polite" className="min-h-5">
            {sent && (
              <p className="text-sm text-cyan flex items-center gap-2">
                <FiCheckCircle aria-hidden="true" /> Opening your email client...
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 bg-gradient-primary text-primary-foreground px-6 py-3.5 rounded-xl font-semibold glow-cyan hover:scale-[1.02] transition-transform min-h-11"
          >
            <FiSend aria-hidden="true" /> Send Message
          </button>
        </motion.form>
      </div>
    </Section>
  );
}

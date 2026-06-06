import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-border mt-10" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">Footer</h2>
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan to-transparent" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          <div>
            <p className="font-display font-bold text-xl text-gradient mb-2" aria-hidden="true">{"<SRS />"}</p>
            <p className="text-sm text-muted-foreground max-w-xs">
              Java Full Stack Developer building scalable, modern web applications.
            </p>
          </div>

          <nav aria-label="Footer quick links">
            <h3 className="font-semibold mb-3 text-sm uppercase tracking-wider text-foreground/80">Quick Links</h3>
            <ul className="space-y-2 list-none m-0 p-0">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-muted-foreground hover:text-cyan transition-colors rounded-md">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-semibold mb-3 text-sm uppercase tracking-wider text-foreground/80">Connect</h3>
            <ul className="flex gap-3 list-none m-0 p-0">
              <li>
                <a href="https://github.com/Smrutiranjan2024" target="_blank" rel="noreferrer noopener" aria-label="Visit GitHub profile (opens in new tab)" className="p-2.5 glass rounded-xl hover:text-cyan transition-colors inline-flex min-h-11 min-w-11 items-center justify-center">
                  <FaGithub size={16} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href="https://linkedin.com/in/smruti-ranjan-sahoo-9b16a1278" target="_blank" rel="noreferrer noopener" aria-label="Open LinkedIn profile (opens in new tab)" className="p-2.5 glass rounded-xl hover:text-cyan transition-colors inline-flex min-h-11 min-w-11 items-center justify-center">
                  <FaLinkedin size={16} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href="mailto:smruti12.raja@gmail.com" aria-label="Send email to smruti12.raja@gmail.com" className="p-2.5 glass rounded-xl hover:text-cyan transition-colors inline-flex min-h-11 min-w-11 items-center justify-center">
                  <FaEnvelope size={16} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Smruti Ranjan Sahoo. All rights reserved.</p>
          <p>
            Designed &amp; Developed by <span className="text-cyan">Smruti Ranjan Sahoo</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

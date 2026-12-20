import Link from "next/link";

const FOOTER_LINKS = [
  { label: "HOME", href: "/#hero" },
  { label: "ABOUT", href: "/#about" },
  { label: "PROJECTS", href: "/#projects" },
  { label: "CERTIFICATES", href: "/#certificates" },
  { label: "SKILLS", href: "/#skills" },
  { label: "CONTACT", href: "/#contact" },
] as const;

const FOOTER_SOCIALS = [
  {
    id: "footer-github",
    shortLabel: "GH",
    ariaLabel: "GitHub profile",
    href: "https://github.com/Malfrmnsyhh",
    external: true,
    download: false,
  },
  {
    id: "footer-linkedin",
    shortLabel: "IN",
    ariaLabel: "LinkedIn profile",
    href: "https://www.linkedin.com/in/akmal-firmansyah-912b34329",
    external: true,
    download: false,
  },
  {
    id: "footer-instagram",
    shortLabel: "IG",
    ariaLabel: "Instagram profile",
    href: "https://instagram.com/malfrmnsyy",
    external: true,
    download: false,
  },
  {
    id: "footer-email",
    shortLabel: "MAIL",
    ariaLabel: "Send email",
    href: "mailto:akmalhard21@gmail.com",
    external: false,
    download: false,
  },
  {
    id: "footer-cv",
    shortLabel: "CV",
    ariaLabel: "Download CV (PDF)",
    href: "/certificates/cv/cv-Muhammad-Akmal-F.pdf",
    external: false,
    download: true,
  },
] as const;

export function Footer() {
  return (
    <footer className="w-full border-t-[1.5px] border-border-crisp bg-bg-chrome-bar pt-8 pb-28 md:pb-8">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-6 px-5 md:px-10 lg:flex-row lg:px-16 xl:px-[120px]">
        {/* Left: Editorial Colophon Copyright */}
        <p className="text-center font-mono text-xs font-medium tabular-nums text-ink-secondary lg:text-left">
          © 2026 Muhammad Akmal Firmansyah · Surabaya, ID
        </p>

        {/* Center: Quick Navigation Links */}
        <nav aria-label="Footer quick links">
          <ul className="flex flex-wrap items-center justify-center gap-x-1 gap-y-1">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-11 items-center rounded-[4px] px-2.5 font-mono text-xs font-bold uppercase tracking-[0.06em] text-ink-primary hover:bg-bg-paper hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-crisp"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right: Crisp Social & CV Buttons (>= 44x44px) */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {FOOTER_SOCIALS.map((social) => (
            <a
              key={social.id}
              id={social.id}
              href={social.href}
              target={social.external ? "_blank" : undefined}
              rel={social.external ? "noopener noreferrer" : undefined}
              download={social.download ? true : undefined}
              aria-label={social.ariaLabel}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-[6px] border-[1.5px] border-border-crisp bg-bg-surface-card px-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.05em] text-ink-primary hover:bg-folder-yellow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-crisp"
            >
              {social.shortLabel}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

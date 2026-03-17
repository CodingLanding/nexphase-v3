import Link from "next/link";

const footerLinks = [
  { label: "Approach", href: "/approach" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Company", href: "/company" },
  { label: "Connect", href: "/connect" },
];

export function Footer() {
  return (
    <footer className="border-t border-meridian bg-void">
      <div className="mx-auto max-w-7xl px-6 py-12 md:px-8 md:py-16 lg:px-12">
        {/* Three-section row */}
        <div className="flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
          {/* Wordmark */}
          <Link
            href="/"
            className="font-display text-lg font-bold tracking-wide text-pearl"
          >
            NEXPHASE
          </Link>

          {/* Nav links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-6">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-silver transition-colors duration-200 hover:text-pearl"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Contact */}
          <a
            href="mailto:info@nexphasellc.com"
            className="font-mono text-sm text-cyan transition-colors duration-200 hover:text-cyan-bright hover:underline"
          >
            info@nexphasellc.com
          </a>
        </div>

        {/* Copyright */}
        <div className="mt-8 border-t border-meridian/50 pt-6">
          <p className="text-xs text-cloud">
            &copy; {new Date().getFullYear()} NexPhase LLC. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

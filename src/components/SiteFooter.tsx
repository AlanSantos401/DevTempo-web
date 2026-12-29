const SOCIALS = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/alan-santos-a27951347/',
    icon: 'linkedin',
  },
  {
    label: 'Portfólio',
    href: null,
    icon: 'portfolio',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/alan_santossan/',
    icon: 'instagram',
  },
] as const;

function SocialIcon({ name }: { name: (typeof SOCIALS)[number]['icon'] }) {
  if (name === 'linkedin') {
    return (
      <svg
        width={17}
        height={17}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    );
  }

  if (name === 'portfolio') {
    return (
      <svg
        width={17}
        height={17}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <circle cx="12" cy="12" r="9" />
        <ellipse cx="12" cy="12" rx="4.2" ry="9" />
        <path d="M3 12h18" />
      </svg>
    );
  }

  return (
    <svg
      width={17}
      height={17}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="3.4" y="3.4" width="17.2" height="17.2" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.1" cy="6.9" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <span className="site-footer__mark" aria-hidden="true">
            AS
          </span>
          <span className="site-footer__name">Alan dos Santos</span>
          <span className="site-footer__dot" aria-hidden="true">
            ·
          </span>
          <span className="site-footer__role">Desenvolvedor Full-Stack</span>
        </div>

        <p className="site-footer__copy">© 2026. Todos os direitos reservados.</p>

        <ul className="site-footer__socials">
          {SOCIALS.map(({ label, href, icon }) => (
            <li key={label}>
              {href ? (
                <a
                  className="site-footer__social"
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                >
                  <SocialIcon name={icon} />
                </a>
              ) : (
                <span
                  className="site-footer__social site-footer__social--pending"
                  role="img"
                  aria-label={label}
                  title={label}
                >
                  <SocialIcon name={icon} />
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

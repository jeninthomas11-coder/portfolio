import { ArrowUp, EnvelopeSimple, GithubLogo, LinkedinLogo } from '@phosphor-icons/react';
import { CONTACT_INFO, NAV_LINKS, PROFILE } from '../data/portfolioData';
import './Footer.css';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <div className="footer__identity">
            <span className="footer__monogram" aria-hidden="true">
              {PROFILE.initials}
            </span>
            <div>
              <p className="footer__name">{PROFILE.name}</p>
              <p className="footer__role">{PROFILE.role}</p>
            </div>
          </div>
          <p className="footer__copy">
            &copy; {new Date().getFullYear()} {PROFILE.name}. Built with React.
          </p>
        </div>

        <nav className="footer__nav" aria-label="Footer navigation">
          {NAV_LINKS.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="footer__link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="footer__social">
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="footer__icon-btn"
            aria-label="Email Jenin Thomas.M"
          >
            <EnvelopeSimple size={18} weight="regular" aria-hidden="true" />
          </a>
          <a
            href={CONTACT_INFO.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__icon-btn"
            aria-label="Jenin Thomas.M on LinkedIn"
          >
            <LinkedinLogo size={18} weight="regular" aria-hidden="true" />
          </a>
          <a
            href={CONTACT_INFO.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__icon-btn"
            aria-label="Jenin Thomas.M on GitHub"
          >
            <GithubLogo size={18} weight="regular" aria-hidden="true" />
          </a>
          <a href="#home" className="footer__top-btn" aria-label="Back to top">
            <ArrowUp size={16} weight="bold" aria-hidden="true" />
            <span>Top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

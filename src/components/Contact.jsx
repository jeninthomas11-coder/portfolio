import { useState } from 'react';
import {
  EnvelopeSimple,
  LinkedinLogo,
  GithubLogo,
  Phone,
  ArrowUpRight,
  Copy,
  Check,
} from '@phosphor-icons/react';
import { CONTACT_INFO } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import './Contact.css';

export function Contact() {
  const [sectionRef, isVisible] = useRevealOnScroll();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div
        ref={sectionRef}
        className={`container reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="section-header">
          <span className="section-eyebrow">Contact</span>
          <h2 className="section-title">Let&apos;s Connect</h2>
          <p className="section-subtitle">
            Open to software development opportunities, AI-focused collaborations, and
            project discussions.
          </p>
        </div>

        <div className="contact__grid">
          <div className="contact__card contact__card--highlight">
            <div className="contact__icon contact__icon--blue" aria-hidden="true">
              <EnvelopeSimple size={24} weight="duotone" />
            </div>
            <div className="contact__meta">
              <span className="contact__label">Email</span>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="contact__value contact__link"
              >
                {CONTACT_INFO.email}
              </a>
            </div>
            <div className="contact__actions">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="btn btn--primary contact__btn"
              >
                <span>Send Email</span>
                <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
              </a>
              <button
                type="button"
                className="btn btn--secondary contact__copy-btn"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <Check size={16} weight="bold" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={16} weight="regular" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <a
            href={CONTACT_INFO.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="contact__card contact__card--interactive"
          >
            <div className="contact__card-top">
              <div className="contact__icon contact__icon--indigo" aria-hidden="true">
                <LinkedinLogo size={24} weight="duotone" />
              </div>
              <ArrowUpRight
                size={20}
                weight="regular"
                className="contact__arrow"
                aria-hidden="true"
              />
            </div>
            <div className="contact__meta">
              <span className="contact__label">LinkedIn</span>
              <span className="contact__value">{CONTACT_INFO.linkedin.label}</span>
            </div>
          </a>

          <a
            href={CONTACT_INFO.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="contact__card contact__card--interactive"
          >
            <div className="contact__card-top">
              <div className="contact__icon contact__icon--blue" aria-hidden="true">
                <GithubLogo size={24} weight="duotone" />
              </div>
              <ArrowUpRight
                size={20}
                weight="regular"
                className="contact__arrow"
                aria-hidden="true"
              />
            </div>
            <div className="contact__meta">
              <span className="contact__label">GitHub</span>
              <span className="contact__value">{CONTACT_INFO.github.label}</span>
            </div>
          </a>

          <a
            href={`tel:${CONTACT_INFO.phone}`}
            className="contact__card contact__card--interactive"
          >
            <div className="contact__card-top">
              <div className="contact__icon contact__icon--indigo" aria-hidden="true">
                <Phone size={24} weight="duotone" />
              </div>
              <ArrowUpRight
                size={20}
                weight="regular"
                className="contact__arrow"
                aria-hidden="true"
              />
            </div>
            <div className="contact__meta">
              <span className="contact__label">Phone</span>
              <span className="contact__value">{CONTACT_INFO.phone}</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}

import {
  ArrowRight,
  Code,
  EnvelopeSimple,
  GraduationCap,
  Cpu,
  GithubLogo,
  LinkedinLogo,
} from '@phosphor-icons/react';
import { CONTACT_INFO, PROFILE } from '../data/portfolioData';
import { Tilt3D } from './Tilt3D';
import './Hero.css';

export function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__bg-grid" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot" aria-hidden="true" />
            <span>{PROFILE.role}</span>
          </div>

          <h1 className="hero__title">
            Hi, I&apos;m <span className="hero__name-accent">{PROFILE.name}</span>
          </h1>

          <p className="hero__lead">{PROFILE.headline}</p>
          <p className="hero__description">{PROFILE.subheadline}</p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">
              <span>Explore Featured Project</span>
              <ArrowRight size={18} weight="bold" aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn--secondary">
              <EnvelopeSimple size={18} weight="regular" aria-hidden="true" />
              <span>Contact Me</span>
            </a>
          </div>

          <div className="hero__social-row" aria-label="Quick profile links">
            <a
              href={CONTACT_INFO.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social-link"
            >
              <GithubLogo size={18} weight="regular" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={CONTACT_INFO.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social-link"
            >
              <LinkedinLogo size={18} weight="regular" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <aside className="hero__visual" aria-label="Developer profile summary">
          <div className="hero__cube-orbit" aria-hidden="true">
            <div className="hero-cube-scene">
              <div className="hero-cube">
                <div className="hero-cube__face hero-cube__face--front" />
                <div className="hero-cube__face hero-cube__face--back" />
                <div className="hero-cube__face hero-cube__face--right" />
                <div className="hero-cube__face hero-cube__face--left" />
                <div className="hero-cube__face hero-cube__face--top" />
                <div className="hero-cube__face hero-cube__face--bottom" />
              </div>
            </div>
          </div>

          <Tilt3D maxTilt={7} scale={1.015}>
            <div className="profile-card">
              <div className="profile-card__top">
                <div className="profile-card__avatar tilt-3d__layer-md" aria-hidden="true">
                  <svg
                    viewBox="0 0 120 120"
                    className="profile-card__avatar-svg"
                    role="img"
                    aria-label="Jenin Thomas.M monogram"
                  >
                    <defs>
                      <linearGradient id="avatarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#2563EB" />
                        <stop offset="100%" stopColor="#4F46E5" />
                      </linearGradient>
                    </defs>
                    <rect width="120" height="120" rx="28" fill="url(#avatarGrad)" />
                    <circle cx="96" cy="24" r="18" fill="rgba(255,255,255,0.12)" />
                    <circle cx="22" cy="98" r="14" fill="rgba(255,255,255,0.1)" />
                    <text
                      x="60"
                      y="70"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontFamily="Space Grotesk, sans-serif"
                      fontWeight="700"
                      fontSize="38"
                      letterSpacing="-1"
                    >
                      JT
                    </text>
                  </svg>
                </div>

                <div className="profile-card__identity tilt-3d__layer-sm">
                  <span className="profile-card__tag">B.Tech IT Candidate</span>
                  <h2 className="profile-card__name">{PROFILE.name}</h2>
                  <p className="profile-card__sub">{PROFILE.location}</p>
                </div>
              </div>

              <div className="profile-card__divider" />

              <dl className="profile-card__facts tilt-3d__layer-sm">
                <div className="profile-card__fact">
                  <dt>
                    <GraduationCap size={18} weight="duotone" aria-hidden="true" />
                    <span>Education</span>
                  </dt>
                  <dd>{PROFILE.degreeShort} &middot; CGPA {PROFILE.cgpa}</dd>
                </div>

                <div className="profile-card__fact">
                  <dt>
                    <Code size={18} weight="duotone" aria-hidden="true" />
                    <span>Languages</span>
                  </dt>
                  <dd>Python, C</dd>
                </div>

                <div className="profile-card__fact">
                  <dt>
                    <Cpu size={18} weight="duotone" aria-hidden="true" />
                    <span>Focus Area</span>
                  </dt>
                  <dd>AI Tools &amp; Software Development</dd>
                </div>
              </dl>

              <div className="profile-card__footer tilt-3d__layer-sm">
                <span className="profile-card__pill">Python / AI Development</span>
                <span className="profile-card__pill">VS Code &amp; Git</span>
              </div>
            </div>
          </Tilt3D>
        </aside>
      </div>
    </section>
  );
}

import { Compass, UsersThree, Lightbulb } from '@phosphor-icons/react';
import { CORE_STRENGTHS, PROFILE } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import './About.css';

export function About() {
  const [sectionRef, isVisible] = useRevealOnScroll();

  return (
    <section id="about" className="section">
      <div
        ref={sectionRef}
        className={`container reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="section-header">
          <span className="section-eyebrow">About</span>
          <h2 className="section-title">Career Objective &amp; Focus</h2>
          <p className="section-subtitle">
            Grounded in strong programming fundamentals and an eagerness to contribute to
            meaningful software and artificial intelligence initiatives.
          </p>
        </div>

        <div className="about__grid">
          <article className="about__statement-card">
            <div className="about__icon-badge" aria-hidden="true">
              <Compass size={24} weight="duotone" />
            </div>
            <h3 className="about__card-title">Career Objective</h3>
            <p className="about__quote">{PROFILE.careerObjective}</p>
          </article>

          <div className="about__pillars">
            {CORE_STRENGTHS.map((strength, idx) => (
              <article key={strength.id} className="about__pillar-card">
                <div
                  className={`about__pillar-icon ${
                    idx % 2 === 0 ? 'about__pillar-icon--blue' : 'about__pillar-icon--indigo'
                  }`}
                  aria-hidden="true"
                >
                  {idx === 0 ? (
                    <Lightbulb size={22} weight="duotone" />
                  ) : (
                    <UsersThree size={22} weight="duotone" />
                  )}
                </div>
                <div>
                  <h3 className="about__pillar-title">{strength.title}</h3>
                  <p className="about__pillar-desc">{strength.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

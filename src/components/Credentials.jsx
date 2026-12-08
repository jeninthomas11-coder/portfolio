import { GraduationCap, Certificate, Trophy, CheckCircle } from '@phosphor-icons/react';
import { ACHIEVEMENTS, CERTIFICATIONS, EDUCATION } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import './Credentials.css';

export function EducationSection() {
  const [sectionRef, isVisible] = useRevealOnScroll();

  return (
    <section id="education" className="section section--surface">
      <div
        ref={sectionRef}
        className={`container reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="section-header">
          <span className="section-eyebrow">Education</span>
          <h2 className="section-title">Academic Background</h2>
          <p className="section-subtitle">
            Formal engineering education in Information Technology.
          </p>
        </div>

        <ol className="timeline">
          {EDUCATION.map((edu) => (
            <li key={edu.id} className="timeline__item">
              <div className="timeline__marker timeline__marker--blue" aria-hidden="true">
                <GraduationCap size={20} weight="duotone" />
              </div>

              <article className="timeline__card">
                <div className="timeline__card-header">
                  <div>
                    <h3 className="timeline__title">{edu.degree}</h3>
                    <p className="timeline__org">{edu.institution}</p>
                  </div>
                  <div className="timeline__metric">
                    <span className="timeline__metric-label">{edu.metricLabel}</span>
                    <span className="timeline__metric-value">{edu.metricValue}</span>
                  </div>
                </div>
                <p className="timeline__desc">{edu.summary}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function CredentialsSection() {
  const [certRef, certVisible] = useRevealOnScroll();
  const [achRef, achVisible] = useRevealOnScroll();

  return (
    <>
      <section id="certifications" className="section">
        <div
          ref={certRef}
          className={`container reveal ${certVisible ? 'is-visible' : ''}`}
        >
          <div className="section-header">
            <span className="section-eyebrow">Certifications</span>
            <h2 className="section-title">Hands-On Certification</h2>
            <p className="section-subtitle">
              Practical collaborative coding and AI implementation experience.
            </p>
          </div>

          <ol className="timeline">
            {CERTIFICATIONS.map((cert) => (
              <li key={cert.id} className="timeline__item">
                <div
                  className="timeline__marker timeline__marker--indigo"
                  aria-hidden="true"
                >
                  <Certificate size={20} weight="duotone" />
                </div>

                <article className="timeline__card">
                  <div className="timeline__card-header">
                    <div>
                      <h3 className="timeline__title">{cert.title}</h3>
                      <p className="timeline__org">{cert.issuer}</p>
                    </div>
                    <span className="timeline__badge">Certified Participation</span>
                  </div>

                  <ul className="timeline__list">
                    {cert.highlights.map((point) => (
                      <li key={point} className="timeline__list-item">
                        <CheckCircle
                          size={18}
                          weight="duotone"
                          className="timeline__check"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="timeline__tags">
                    {cert.tags.map((tag) => (
                      <span key={tag} className="timeline__tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="achievements" className="section section--surface">
        <div
          ref={achRef}
          className={`container reveal ${achVisible ? 'is-visible' : ''}`}
        >
          <div className="section-header">
            <span className="section-eyebrow">Achievements</span>
            <h2 className="section-title">Conference Participation</h2>
            <p className="section-subtitle">
              Academic engagement and technical conference participation.
            </p>
          </div>

          <div className="achievement-grid">
            {ACHIEVEMENTS.map((item) => (
              <article key={item.id} className="achievement-card">
                <div className="achievement-card__icon" aria-hidden="true">
                  <Trophy size={24} weight="duotone" />
                </div>
                <div className="achievement-card__body">
                  <span className="achievement-card__tag">{item.tag}</span>
                  <h3 className="achievement-card__title">{item.title}</h3>
                  <p className="achievement-card__org">{item.organizer}</p>
                  <p className="achievement-card__desc">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

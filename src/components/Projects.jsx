import { CheckCircle, Cpu, VideoCamera, Crosshair } from '@phosphor-icons/react';
import { FEATURED_PROJECT } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { Tilt3D } from './Tilt3D';
import './Projects.css';

export function Projects() {
  const [sectionRef, isVisible] = useRevealOnScroll();

  return (
    <section id="projects" className="section">
      <div
        ref={sectionRef}
        className={`container reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="section-header">
          <span className="section-eyebrow">Projects</span>
          <h2 className="section-title">Featured Project</h2>
          <p className="section-subtitle">
            Applying Python and AI development concepts to intelligent real-time software.
          </p>
        </div>

        <article className="project-card">
          <div className="project-card__visual" aria-hidden="true">
            <Tilt3D className="project-card__tilt" maxTilt={6} scale={1.015}>
              <div className="project-diagram">
                <div className="project-diagram__header">
                  <span className="project-diagram__dot" />
                  <span className="project-diagram__dot" />
                  <span className="project-diagram__dot" />
                  <span className="project-diagram__label">system-architecture.py</span>
                </div>

                <div className="project-diagram__flow">
                  <div className="project-diagram__node tilt-3d__layer-sm">
                    <div className="project-diagram__node-icon project-diagram__node-icon--blue">
                      <VideoCamera size={22} weight="duotone" />
                    </div>
                    <div>
                      <p className="project-diagram__node-title">Real-Time Video Stream</p>
                      <p className="project-diagram__node-sub">Live camera input feed</p>
                    </div>
                  </div>

                  <div className="project-diagram__connector" />

                  <div className="project-diagram__node tilt-3d__layer-md">
                    <div className="project-diagram__node-icon project-diagram__node-icon--indigo">
                      <Crosshair size={22} weight="duotone" />
                    </div>
                    <div>
                      <p className="project-diagram__node-title">Object Detection</p>
                      <p className="project-diagram__node-sub">AI-powered recognition</p>
                    </div>
                  </div>

                  <div className="project-diagram__connector" />

                  <div className="project-diagram__node tilt-3d__layer-sm">
                    <div className="project-diagram__node-icon project-diagram__node-icon--blue">
                      <Cpu size={22} weight="duotone" />
                    </div>
                    <div>
                      <p className="project-diagram__node-title">Remote Car Software</p>
                      <p className="project-diagram__node-sub">Python / AI control logic</p>
                    </div>
                  </div>
                </div>
              </div>
            </Tilt3D>
          </div>

          <div className="project-card__content">
            <span className="project-card__badge">{FEATURED_PROJECT.badge}</span>
            <h3 className="project-card__title">{FEATURED_PROJECT.title}</h3>
            <p className="project-card__summary">{FEATURED_PROJECT.summary}</p>

            <ul className="project-card__highlights">
              {FEATURED_PROJECT.highlights.map((item) => (
                <li key={item} className="project-card__highlight">
                  <CheckCircle
                    size={20}
                    weight="duotone"
                    className="project-card__check"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="project-card__tags" aria-label="Technology stack">
              {FEATURED_PROJECT.tags.map((tag) => (
                <span key={tag} className="project-card__tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

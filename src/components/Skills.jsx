import {
  Code,
  TerminalWindow,
  Sparkle,
  GitBranch,
  BracketsCurly,
} from '@phosphor-icons/react';
import { SKILLS } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { Tilt3D } from './Tilt3D';
import './Skills.css';

const ICON_MAP = {
  code: Code,
  terminal: TerminalWindow,
  sparkle: Sparkle,
  git: GitBranch,
  brackets: BracketsCurly,
};

export function Skills() {
  const [sectionRef, isVisible] = useRevealOnScroll();

  return (
    <section id="skills" className="section section--surface">
      <div
        ref={sectionRef}
        className={`container reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="section-header">
          <span className="section-eyebrow">Skills</span>
          <h2 className="section-title">Technical Toolkit</h2>
          <p className="section-subtitle">
            Core programming languages, AI tools, and development utilities used to build
            software and collaborate effectively.
          </p>
        </div>

        <div className="skills__grid">
          {SKILLS.map((skill) => {
            const IconComponent = ICON_MAP[skill.icon] || Code;
            return (
              <Tilt3D key={skill.id} maxTilt={6} scale={1.015}>
                <article className="skill-card">
                  <div className="skill-card__top">
                    <div
                      className={`skill-card__icon skill-card__icon--${skill.accent} tilt-3d__layer-sm`}
                      aria-hidden="true"
                    >
                      <IconComponent size={24} weight="duotone" />
                    </div>
                    <span className="skill-card__category">{skill.category}</span>
                  </div>

                  <h3 className="skill-card__name">{skill.name}</h3>
                  <p className="skill-card__desc">{skill.description}</p>
                </article>
              </Tilt3D>
            );
          })}
        </div>
      </div>
    </section>
  );
}

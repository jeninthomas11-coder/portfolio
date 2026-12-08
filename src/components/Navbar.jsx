import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { List, X, ArrowUpRight } from '@phosphor-icons/react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';
import { useActiveSection } from '../hooks/useActiveSection';
import './Navbar.css';

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeId = useActiveSection(SECTION_IDS);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    if (menuOpen) {
      document.documentElement.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.documentElement.style.overflow = '';
    }

    return () => {
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#home" className="navbar__brand" aria-label={`${PROFILE.name} — Home`}>
          <span className="navbar__monogram" aria-hidden="true">
            {PROFILE.initials}
          </span>
          <span className="navbar__brand-text">
            <span className="navbar__name">{PROFILE.name}</span>
            <span className="navbar__role">Software Developer</span>
          </span>
        </a>

        <nav className="navbar__desktop" aria-label="Primary navigation">
          <ul className="navbar__list">
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`navbar__link ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <a href="#contact" className="navbar__cta">
            <span>Connect</span>
            <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
          </a>
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          className="navbar__toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation-drawer"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? (
            <X size={22} weight="bold" aria-hidden="true" />
          ) : (
            <List size={22} weight="bold" aria-hidden="true" />
          )}
        </button>
      </div>

      {createPortal(
        <>
          <div
            className={`mobile-backdrop ${menuOpen ? 'is-open' : ''}`}
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />

          <nav
            id="mobile-navigation-drawer"
            className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
            aria-label="Mobile navigation"
            aria-hidden={!menuOpen}
          >
            <div className="mobile-drawer__header">
              <span className="mobile-drawer__title">Navigation</span>
              <button
                type="button"
                className="mobile-drawer__close"
                aria-label="Close navigation menu"
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => {
                  setMenuOpen(false);
                  menuButtonRef.current?.focus();
                }}
              >
                <X size={20} weight="bold" aria-hidden="true" />
              </button>
            </div>

            <ul className="mobile-drawer__list">
              {NAV_LINKS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`mobile-drawer__link ${isActive ? 'is-active' : ''}`}
                      tabIndex={menuOpen ? 0 : -1}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={handleLinkClick}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </>,
        document.body
      )}
    </header>
  );
}

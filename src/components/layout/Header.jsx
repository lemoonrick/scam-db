import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import './Header.css';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20);
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="container header__inner">
        <Link to="/" className="header__logo" aria-label="ScamDB Home">
          <div className="header__logo-icon">
            <svg
              width="34"
              height="34"
              viewBox="0 0 34 34"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                width="34"
                height="34"
                rx="10"
                fill="var(--color-primary)"
              />
              <path
                d="M17 8L8 13V21L17 26L26 21V13L17 8Z"
                fill="white"
                fillOpacity="0.2"
                stroke="white"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path d="M17 12L12 15V19L17 22L22 19V15L17 12Z" fill="white" />
            </svg>
          </div>
          <div className="header__logo-text">
            <span className="header__logo-name">ScamDB</span>
            <span className="header__logo-sub">by myfactree.org</span>
          </div>
        </Link>

        <nav className="header__nav" aria-label="Main navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `header__nav-link ${isActive ? 'header__nav-link--active' : ''}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/scams"
            className={({ isActive }) =>
              `header__nav-link ${isActive ? 'header__nav-link--active' : ''}`
            }
          >
            Browse Scams
          </NavLink>
          <NavLink
            to="/reports"
            className={({ isActive }) =>
              `header__nav-link ${isActive ? 'header__nav-link--active' : ''}`
            }
          >
            Community Reports
          </NavLink>
          <NavLink
            to="/submit"
            className={({ isActive }) =>
              `header__nav-link ${isActive ? 'header__nav-link--active' : ''}`
            }
          >
            Submit a Scam
          </NavLink>
          <a
            href="https://myfactree.org"
            target="_blank"
            rel="noopener noreferrer"
            className="header__nav-link"
          >
            myfactree.org ↗
          </a>
        </nav>

        <div className="header__actions">
          <a
            href="https://cybercrime.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="header__cta"
          >
            Report a Scam
          </a>
          <button
            className="header__burger"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <span
              className={`header__burger-icon ${mobileOpen ? 'header__burger-icon--open' : ''}`}
            >
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="header__mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
          >
            <nav className="header__mobile-nav">
              <Link
                to="/"
                className="header__mobile-link"
                onClick={() => setMobileOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/scams"
                className="header__mobile-link"
                onClick={() => setMobileOpen(false)}
              >
                Browse Scams
              </Link>
              <Link
                to="/reports"
                className="header__mobile-link"
                onClick={() => setMobileOpen(false)}
              >
                Community Reports
              </Link>
              <Link
                to="/submit"
                className="header__mobile-link"
                onClick={() => setMobileOpen(false)}
              >
                Submit a Scam
              </Link>
              <a
                href="https://myfactree.org"
                target="_blank"
                rel="noopener noreferrer"
                className="header__mobile-link"
              >
                myfactree.org
              </a>
              <a
                href="https://cybercrime.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="header__mobile-link header__mobile-link--cta"
              >
                Report a Scam
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

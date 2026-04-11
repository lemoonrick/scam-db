import { Link } from 'react-router-dom';
import './Footer.css';

const SOCIAL_LINKS = [
  {
    label: 'Instagram',
    href: 'https://instagram.com/myfactree',
    icon: 'fa-brands fa-instagram',
  },
  {
    label: 'Twitter/X',
    href: 'https://x.com/myfactree',
    icon: 'fa-brands fa-x-twitter',
  },
  {
    label: 'YouTube',
    href: 'https://youtube.com/@myfactree',
    icon: 'fa-brands fa-youtube',
  },
  {
    label: 'Facebook',
    href: 'https://facebook.com/myfactree',
    icon: 'fa-brands fa-facebook-f',
  },
];

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Browse Scams', to: '/scams' },
  { label: 'Community Reports', to: '/reports' },
  { label: 'Submit a Scam', to: '/submit' },
  { label: 'myfactree.org', href: 'https://myfactree.org' },
];

const RESOURCES = [
  { label: 'Report Cybercrime', href: 'https://cybercrime.gov.in' },
  { label: 'Cybercrime Helpline: 1930', href: 'tel:1930' },
  { label: 'SEBI Investor Grievance', href: 'https://scores.sebi.gov.in' },
  { label: 'RBI Sachet Portal', href: 'https://sachet.rbi.org.in' },
  { label: 'UIDAI (Aadhaar)', href: 'https://uidai.gov.in' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Link to="/" className="footer__logo">
            <svg
              width="30"
              height="30"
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
            <span>ScamDB</span>
          </Link>
          <p className="footer__tagline">
            A free, public scam awareness database by myfactree.org. Built to
            educate, not to scare.
          </p>
          <div className="footer__socials">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-btn"
                aria-label={s.label}
              >
                <i className={s.icon} />
              </a>
            ))}
          </div>
        </div>

        <div className="footer__col">
          <h4 className="footer__col-title">Navigate</h4>
          <ul className="footer__links">
            {NAV_LINKS.map((l) =>
              l.to ? (
                <li key={l.label}>
                  <Link to={l.to} className="footer__link">
                    {l.label}
                  </Link>
                </li>
              ) : (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer__link"
                  >
                    {l.label}
                  </a>
                </li>
              ),
            )}
          </ul>
        </div>

        <div className="footer__col">
          <h4 className="footer__col-title">Official Resources</h4>
          <ul className="footer__links">
            {RESOURCES.map((r) => (
              <li key={r.label}>
                <a
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__link"
                >
                  {r.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4 className="footer__col-title">Emergency</h4>
          <div className="footer__emergency">
            <a href="tel:1930" className="footer__helpline">
              <span className="footer__helpline-number">1930</span>
              <span className="footer__helpline-label">
                National Cybercrime Helpline
              </span>
            </a>
            <p className="footer__emergency-note">
              If you've been scammed, call immediately. Available 24/7.
            </p>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__copy">
            &copy; {new Date().getFullYear()} myfactree.org. All rights
            reserved.
          </p>
          <p className="footer__disclaimer">
            ScamDB is for awareness only. Always verify through official
            sources.
          </p>
        </div>
      </div>
    </footer>
  );
}

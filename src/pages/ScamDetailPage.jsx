import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useScamBySlug, useScams } from '../hooks/useScams'
import SeverityBadge from '../components/ui/SeverityBadge'
import ScamCard from '../components/ui/ScamCard'
import Icon from '../components/ui/Icons'
import { formatCaseCount } from '../utils/helpers'
import './ScamDetailPage.css'

const CATEGORY_EMOJIS = {
  Phishing: '🎣',
  Romance: '💔',
  'Tech Support': '💻',
  Financial: '💸',
  Employment: '💼',
  'Identity Theft': '🪪',
  Education: '🎓',
  Utility: '⚡',
  'E-Commerce': '🛒',
}

export default function ScamDetailPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { scam, loading } = useScamBySlug(slug)
  const { scams } = useScams()

  // Related scams: same category, exclude current
  const related = scams
    .filter((s) => s.category === scam?.category && s.slug !== slug)
    .slice(0, 3)

  if (loading) {
    return (
      <div className="detail-loading">
        <div className="container">
          <div className="detail-loading__content">
            <div className="skeleton" style={{ height: 28, width: 120, borderRadius: 99 }} />
            <div className="skeleton" style={{ height: 52, width: '60%', marginTop: 16 }} />
            <div className="skeleton" style={{ height: 24, width: '40%', marginTop: 12 }} />
            <div className="skeleton" style={{ height: 200, marginTop: 32, borderRadius: 16 }} />
          </div>
        </div>
      </div>
    )
  }

  if (!scam) {
    return (
      <div className="detail-notfound">
        <div className="container">
          <div className="detail-notfound__inner">
            <span className="detail-notfound__emoji">🔍</span>
            <h1>Scam not found</h1>
            <p>We couldn't find a scam matching that URL. It may have been moved or renamed.</p>
            <Link to="/scams" className="detail-notfound__btn">Browse all scams</Link>
          </div>
        </div>
      </div>
    )
  }

  const emoji = CATEGORY_EMOJIS[scam.category] || '⚠️'

  return (
    <div className="detail-page">
      {/* Back nav */}
      <div className="detail-page__nav">
        <div className="container">
          <button className="detail-page__back" onClick={() => navigate(-1)}>
            <Icon name="back" size={16} />
            Back
          </button>
          <div className="detail-page__breadcrumb">
            <Link to="/">Home</Link>
            <Icon name="chevron" size={13} />
            <Link to="/scams">Scams</Link>
            <Icon name="chevron" size={13} />
            <span>{scam.title}</span>
          </div>
        </div>
      </div>

      {/* Hero */}
      <motion.div
        className="detail-page__hero"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="container">
          <div className="detail-page__hero-inner">
            <div className="detail-page__hero-left">
              <div className="detail-page__meta">
                <span className="detail-page__emoji">{emoji}</span>
                <span className="detail-page__category">{scam.category}</span>
                <SeverityBadge severity={scam.severity} size="md" />
              </div>
              <h1 className="detail-page__title">{scam.title}</h1>
              <p className="detail-page__lead">{scam.short_description}</p>
              <div className="detail-page__stat">
                <Icon name="trending-up" size={16} color="var(--color-accent-red)" />
                <span>
                  <strong>{formatCaseCount(scam.reported_cases)}</strong> reported cases
                </span>
              </div>
            </div>

            <div className="detail-page__hero-right">
              <div className="detail-page__share">
                <p className="detail-page__share-label">Share this page</p>
                <div className="detail-page__share-btns">
                  <a
                    href={`https://twitter.com/intent/tweet?text=Learn about the "${scam.title}" scam&url=${encodeURIComponent(window.location.href)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="detail-page__share-btn"
                  >
                    Share on X
                  </a>
                  <button
                    className="detail-page__share-btn"
                    onClick={() => navigator.clipboard.writeText(window.location.href)}
                  >
                    Copy link
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Body */}
      <div className="container detail-page__body">
        <div className="detail-page__main">

          {/* How it works */}
          <motion.section
            className="detail-section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <h2 className="detail-section__title">
              <span className="detail-section__icon">🧠</span>
              How this scam works
            </h2>
            <p className="detail-section__body">{scam.how_it_works}</p>
          </motion.section>

          {/* Red flags */}
          <motion.section
            className="detail-section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.18 }}
          >
            <h2 className="detail-section__title">
              <span className="detail-section__icon">🚩</span>
              Red flags to watch for
            </h2>
            <ul className="detail-section__list detail-section__list--red">
              {scam.red_flags.map((flag, i) => (
                <li key={i} className="detail-section__list-item">
                  <Icon name="warning" size={16} color="var(--color-accent-red)" />
                  <span>{flag}</span>
                </li>
              ))}
            </ul>
          </motion.section>

          {/* What to do */}
          <motion.section
            className="detail-section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.26 }}
          >
            <h2 className="detail-section__title">
              <span className="detail-section__icon">✅</span>
              What to do
            </h2>
            <ul className="detail-section__list detail-section__list--green">
              {scam.what_to_do.map((action, i) => (
                <li key={i} className="detail-section__list-item">
                  <Icon name="check-circle" size={16} color="var(--color-accent-green)" />
                  <span>{action}</span>
                </li>
              ))}
            </ul>
          </motion.section>

          {/* Tags */}
          {scam.tags?.length > 0 && (
            <motion.div
              className="detail-page__tags"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.32 }}
            >
              <Icon name="tag" size={14} color="var(--color-text-tertiary)" />
              {scam.tags.map((tag) => (
                <Link
                  key={tag}
                  to={`/scams?q=${encodeURIComponent(tag)}`}
                  className="detail-page__tag"
                >
                  {tag}
                </Link>
              ))}
            </motion.div>
          )}
        </div>

        {/* Sidebar */}
        <aside className="detail-page__sidebar">
          <motion.div
            className="detail-sidebar__card detail-sidebar__card--emergency"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <h3 className="detail-sidebar__title">Been scammed?</h3>
            <p className="detail-sidebar__body">
              Act fast. Every minute counts when it comes to recovering lost funds.
            </p>
            <a href="tel:1930" className="detail-sidebar__helpline">
              <span className="detail-sidebar__helpline-num">1930</span>
              <span className="detail-sidebar__helpline-label">National Cybercrime Helpline</span>
            </a>
            <a
              href="https://cybercrime.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="detail-sidebar__report-btn"
            >
              File a complaint online
              <Icon name="external-link" size={13} />
            </a>
          </motion.div>

          <motion.div
            className="detail-sidebar__card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.28 }}
          >
            <h3 className="detail-sidebar__title">Quick facts</h3>
            <ul className="detail-sidebar__facts">
              <li>
                <span className="detail-sidebar__fact-label">Category</span>
                <span className="detail-sidebar__fact-value">{scam.category}</span>
              </li>
              <li>
                <span className="detail-sidebar__fact-label">Risk Level</span>
                <SeverityBadge severity={scam.severity} size="sm" />
              </li>
              <li>
                <span className="detail-sidebar__fact-label">Reported Cases</span>
                <span className="detail-sidebar__fact-value">{formatCaseCount(scam.reported_cases)}</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            className="detail-sidebar__card detail-sidebar__card--test"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.36 }}
          >
            <span className="detail-sidebar__test-emoji">🎯</span>
            <h3 className="detail-sidebar__title">Test your knowledge</h3>
            <p className="detail-sidebar__body">
              Think you can spot a scam in real life? Try our interactive quiz.
            </p>
            <Link to="/#spot-the-scam" className="detail-sidebar__test-btn">
              Try Spot the Scam
            </Link>
          </motion.div>
        </aside>
      </div>

      {/* Related scams */}
      {related.length > 0 && (
        <div className="detail-page__related">
          <div className="container">
            <h2 className="detail-page__related-title">Related scams in {scam.category}</h2>
            <div className="detail-page__related-grid">
              {related.map((s, i) => (
                <ScamCard key={s.id} scam={s} index={i} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

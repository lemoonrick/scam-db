import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useReports } from '../hooks/useReports'
import { formatDate } from '../utils/helpers'
import Icon from '../components/ui/Icons'
import './ReportsPage.css'

const PLATFORM_EMOJIS = {
  WhatsApp: '💬', 'Phone Call': '📞', SMS: '📱', Email: '📧',
  Instagram: '📸', Facebook: '👥', Telegram: '✈️', 'Dating App': '❤️',
  'Job Portal': '💼', Website: '🌐', 'In Person': '🤝', Other: '⚠️',
}

function ReportCard({ report, index }) {
  const [expanded, setExpanded] = useState(false)
  const platformEmoji = PLATFORM_EMOJIS[report.scam_platform] || '⚠️'
  const isLong = report.what_happened.length > 220

  return (
    <motion.div
      className="report-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="report-card__top">
        <div className="report-card__meta">
          <span className="report-card__platform">{platformEmoji} {report.scam_platform}</span>
          <span className="report-card__category">{report.scam_category}</span>
        </div>
        <span className="report-card__date">{formatDate(report.date)}</span>
      </div>

      <div className="report-card__body">
        <p className={`report-card__text ${!expanded && isLong ? 'report-card__text--clamped' : ''}`}>
          "{report.what_happened}"
        </p>
        {isLong && (
          <button className="report-card__expand" onClick={() => setExpanded(!expanded)}>
            {expanded ? 'Show less' : 'Read more'}
          </button>
        )}
      </div>

      {report.red_flags_noticed && (
        <div className="report-card__flags">
          <span className="report-card__flags-label">🚩 Red flag spotted:</span>
          <span>{report.red_flags_noticed}</span>
        </div>
      )}

      <div className="report-card__footer">
        <div className="report-card__author">
          <div className="report-card__avatar">
            {report.display_name.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="report-card__name">{report.display_name}</p>
            {report.city && report.state && (
              <p className="report-card__location">{report.city}, {report.state}</p>
            )}
          </div>
        </div>

        {report.amount_lost > 0 && (
          <div className="report-card__loss">
            <span className="report-card__loss-label">Lost</span>
            <span className="report-card__loss-amount">
              ₹{Number(report.amount_lost).toLocaleString('en-IN')}
            </span>
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default function ReportsPage() {
  const { reports, loading } = useReports()
  const [filter, setFilter] = useState('All')

  const categories = ['All', ...new Set(reports.map(r => r.scam_category).filter(Boolean))]
  const filtered = filter === 'All' ? reports : reports.filter(r => r.scam_category === filter)

  return (
    <div className="reports-page">
      <div className="reports-page__hero">
        <div className="container">
          <motion.div
            className="reports-page__hero-inner"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="reports-page__title">Community Reports</h1>
            <p className="reports-page__subtitle">
              Real experiences from real people. Every story here was reviewed by our
              team and shared with permission to help others stay safe.
            </p>
            <Link to="/submit" className="reports-page__cta">
              Share your experience
              <Icon name="arrow" size={15} />
            </Link>
          </motion.div>
        </div>
      </div>

      <div className="container reports-page__body">
        <div className="reports-page__filters">
          {categories.map(cat => (
            <button
              key={cat}
              className={`reports-filter__btn ${filter === cat ? 'reports-filter__btn--active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="reports-page__skeleton">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="skeleton" style={{ height: 220, borderRadius: 16 }} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="reports-page__empty">
            <span>📭</span>
            <p>No reports yet in this category.</p>
          </div>
        ) : (
          <div className="reports-page__grid">
            {filtered.map((report, i) => (
              <ReportCard key={report.id} report={report} index={i} />
            ))}
          </div>
        )}

        <div className="reports-page__submit-nudge">
          <div className="reports-nudge__inner">
            <span>🛡️</span>
            <div>
              <h3>Had a scam experience?</h3>
              <p>Your story could stop someone else from being scammed.</p>
            </div>
            <Link to="/submit" className="reports-nudge__btn">
              Submit a report
              <Icon name="arrow" size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

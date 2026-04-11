import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useReports } from '../../hooks/useReports'
import { formatDate } from '../../utils/helpers'
import Icon from '../ui/Icons'
import './CommunityReports.css'

const PLATFORM_EMOJIS = {
  WhatsApp: '💬', 'Phone Call': '📞', SMS: '📱', Email: '📧',
  Instagram: '📸', Facebook: '👥', Telegram: '✈️', 'Dating App': '❤️',
  'Job Portal': '💼', Website: '🌐', 'In Person': '🤝', Other: '⚠️',
}

export default function CommunityReports() {
  const { reports, loading } = useReports()

  // Only show latest 3 on homepage
  const preview = reports.slice(0, 3)

  return (
    <section className="community-section">
      <div className="container">

        <motion.div
          className="community__header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <p className="community__eyebrow">From the community</p>
            <h2 className="community__title">Real stories. Real scams.</h2>
            <p className="community__subtitle">
              Submitted by people who've been there — so you don't have to be.
            </p>
          </div>
          <Link to="/reports" className="community__view-all">
            View all reports
            <Icon name="arrow" size={15} />
          </Link>
        </motion.div>

        {loading ? (
          <div className="community__skeleton">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="skeleton community__skeleton-card" />
            ))}
          </div>
        ) : preview.length === 0 ? (
          <motion.div
            className="community__empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p>No reports yet. <Link to="/submit">Be the first to share your experience.</Link></p>
          </motion.div>
        ) : (
          <div className="community__grid">
            {preview.map((report, i) => (
              <motion.div
                key={report.id}
                className="community-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Quote mark */}
                <div className="community-card__quote">"</div>

                <p className="community-card__text">
                  {report.what_happened.length > 180
                    ? report.what_happened.slice(0, 180).trim() + '...'
                    : report.what_happened}
                </p>

                {report.red_flags_noticed && (
                  <div className="community-card__flag">
                    <span>🚩</span>
                    <span>{report.red_flags_noticed.length > 100
                      ? report.red_flags_noticed.slice(0, 100).trim() + '...'
                      : report.red_flags_noticed}
                    </span>
                  </div>
                )}

                <div className="community-card__footer">
                  <div className="community-card__author">
                    <div className="community-card__avatar">
                      {report.display_name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="community-card__name">{report.display_name}</p>
                      {report.city && report.state && (
                        <p className="community-card__location">{report.city}, {report.state}</p>
                      )}
                    </div>
                  </div>

                  <div className="community-card__meta">
                    <span className="community-card__platform">
                      {PLATFORM_EMOJIS[report.scam_platform] || '⚠️'} {report.scam_platform}
                    </span>
                    {report.amount_lost > 0 && (
                      <span className="community-card__loss">
                        ₹{Number(report.amount_lost).toLocaleString('en-IN')} lost
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        <motion.div
          className="community__cta"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <p>Had a scam experience?</p>
          <Link to="/submit" className="community__submit-btn">
            Share your story
            <Icon name="arrow" size={15} />
          </Link>
        </motion.div>

      </div>
    </section>
  )
}

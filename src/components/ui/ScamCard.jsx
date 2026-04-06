import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import SeverityBadge from './SeverityBadge'
import Icon from './Icons'
import { formatCaseCount, getSeverityConfig } from '../../utils/helpers'
import './ScamCard.css'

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

export default function ScamCard({ scam, index = 0 }) {
  const emoji = CATEGORY_EMOJIS[scam.category] || '⚠️'
  const severityConfig = getSeverityConfig(scam.severity)

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link to={`/scams/${scam.slug}`} className="scam-card" aria-label={`Learn about ${scam.title}`}>
        <div className="scam-card__accent" style={{ background: severityConfig.subtleColor }} />

        <div className="scam-card__top">
          <div className="scam-card__emoji">{emoji}</div>
          <SeverityBadge severity={scam.severity} />
        </div>

        <div className="scam-card__body">
          <p className="scam-card__category">{scam.category}</p>
          <h3 className="scam-card__title">{scam.title}</h3>
          <p className="scam-card__description">{scam.short_description}</p>
        </div>

        <div className="scam-card__footer">
          <div className="scam-card__stat">
            <Icon name="trending-up" size={13} />
            <span>{formatCaseCount(scam.reported_cases)} reports</span>
          </div>
          <div className="scam-card__arrow">
            <Icon name="arrow" size={15} />
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

import { getSeverityConfig } from '../../utils/helpers'
import './SeverityBadge.css'

export default function SeverityBadge({ severity, size = 'sm' }) {
  const config = getSeverityConfig(severity)
  return (
    <span
      className={`severity-badge severity-badge--${severity} severity-badge--${size}`}
      style={{ '--badge-color': config.color, '--badge-subtle': config.subtleColor }}
    >
      <span className="severity-badge__dot" />
      {config.label}
    </span>
  )
}

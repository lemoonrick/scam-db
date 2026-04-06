/**
 * Utility helpers
 */

export function formatDate(dateStr) {
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

export function truncate(text, maxLength = 120) {
  if (!text) return ''
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength).trim() + '...'
}

export function getSeverityConfig(severity) {
  switch (severity) {
    case 'high':
      return {
        label: 'High Risk',
        color: 'var(--color-accent-red)',
        subtleColor: 'var(--color-accent-red-subtle)',
        gradient: 'var(--gradient-red)',
      }
    case 'medium':
      return {
        label: 'Medium Risk',
        color: 'var(--color-accent-amber)',
        subtleColor: 'var(--color-accent-amber-subtle)',
        gradient: 'var(--gradient-amber)',
      }
    default:
      return {
        label: 'Low Risk',
        color: 'var(--color-accent-green)',
        subtleColor: 'var(--color-accent-green-subtle)',
        gradient: 'var(--gradient-green)',
      }
  }
}

export function formatCaseCount(count) {
  if (!count) return '0'
  return count.toLocaleString('en-IN')
}

export const SUGGESTED_QUERIES = [
  'UPI fraud',
  'WhatsApp scam',
  'fake job offer',
  'investment fraud',
  'phishing email',
  'Aadhaar misuse',
  'online shopping scam',
  'romance scam',
  'loan app',
  'lottery scam',
]

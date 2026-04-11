import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Icon from '../components/ui/Icons'
import './SubmitPage.css'

const SUBMIT_API = 'https://myfactree.org/wp-json/scamdb/v1/submit'

const CATEGORIES = ['Phishing','Romance','Tech Support','Financial','Employment','Identity Theft','Education','Utility','E-Commerce','Other']
const PLATFORMS = ['WhatsApp','Phone Call','SMS','Email','Instagram','Facebook','Telegram','Dating App','Job Portal','Website','In Person','Other']
const STATES = ['Andhra Pradesh','Delhi','Gujarat','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Punjab','Rajasthan','Tamil Nadu','Telangana','Uttar Pradesh','West Bengal','Other']

const EMPTY_FORM = {
  scam_category: '',
  scam_platform: '',
  what_happened: '',
  red_flags_noticed: '',
  amount_lost: '',
  reported_to_police: '',
  city: '',
  state: '',
  submitter_name: '',
  submitter_email: '',
  consent: false,
}

export default function SubmitPage() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | error

  function update(field, value) {
    setForm(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: null }))
  }

  function validate() {
    const e = {}
    if (!form.scam_category) e.scam_category = 'Please select a category'
    if (!form.scam_platform) e.scam_platform = 'Please select a platform'
    if (!form.what_happened || form.what_happened.trim().length < 30)
      e.what_happened = 'Please describe what happened (at least 30 characters)'
    if (!form.consent) e.consent = 'Please confirm your consent'
    return e
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }

    setStatus('submitting')
    try {
      const res = await fetch(SUBMIT_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Submission failed')
      setStatus('success')
      setForm(EMPTY_FORM)
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="submit-page">
      <div className="submit-page__hero">
        <div className="container">
          <motion.div
            className="submit-page__hero-inner"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="submit-page__badge">
              <span>🛡️</span> Community Report
            </div>
            <h1 className="submit-page__title">Share your experience</h1>
            <p className="submit-page__subtitle">
              Your story could protect someone else. All submissions are reviewed
              before being published. Personal details are never shared publicly.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container submit-page__body">
        <AnimatePresence mode="wait">
          {status === 'success' ? (
            <motion.div
              key="success"
              className="submit-page__success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <div className="submit-success__icon">✅</div>
              <h2>Thank you for sharing</h2>
              <p>
                Your submission has been received and is under review. Once approved,
                it will appear on the Community Reports page to help others stay safe.
              </p>
              <button
                className="submit-success__btn"
                onClick={() => setStatus('idle')}
              >
                Submit another report
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              className="submit-page__layout"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <form className="submit-form" onSubmit={handleSubmit} noValidate>

                <div className="submit-form__section">
                  <h2 className="submit-form__section-title">About the scam</h2>

                  <div className="submit-form__row">
                    <div className={`submit-form__field ${errors.scam_category ? 'submit-form__field--error' : ''}`}>
                      <label className="submit-form__label">Scam type <span>*</span></label>
                      <select
                        className="submit-form__select"
                        value={form.scam_category}
                        onChange={e => update('scam_category', e.target.value)}
                      >
                        <option value="">Select a category</option>
                        {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                      {errors.scam_category && <p className="submit-form__error">{errors.scam_category}</p>}
                    </div>

                    <div className={`submit-form__field ${errors.scam_platform ? 'submit-form__field--error' : ''}`}>
                      <label className="submit-form__label">How were you contacted? <span>*</span></label>
                      <select
                        className="submit-form__select"
                        value={form.scam_platform}
                        onChange={e => update('scam_platform', e.target.value)}
                      >
                        <option value="">Select a platform</option>
                        {PLATFORMS.map(p => <option key={p} value={p}>{p}</option>)}
                      </select>
                      {errors.scam_platform && <p className="submit-form__error">{errors.scam_platform}</p>}
                    </div>
                  </div>

                  <div className={`submit-form__field ${errors.what_happened ? 'submit-form__field--error' : ''}`}>
                    <label className="submit-form__label">What happened? <span>*</span></label>
                    <textarea
                      className="submit-form__textarea"
                      placeholder="Describe the scam in as much detail as you're comfortable sharing. How did they contact you? What did they say? What happened next?"
                      rows={6}
                      value={form.what_happened}
                      onChange={e => update('what_happened', e.target.value)}
                    />
                    <div className="submit-form__char-count">
                      {form.what_happened.length} characters {form.what_happened.length < 30 && '(minimum 30)'}
                    </div>
                    {errors.what_happened && <p className="submit-form__error">{errors.what_happened}</p>}
                  </div>

                  <div className="submit-form__field">
                    <label className="submit-form__label">Red flags you noticed <span className="submit-form__optional">(optional)</span></label>
                    <textarea
                      className="submit-form__textarea"
                      placeholder="What seemed suspicious? What gave it away — even if you only realised afterwards?"
                      rows={4}
                      value={form.red_flags_noticed}
                      onChange={e => update('red_flags_noticed', e.target.value)}
                    />
                  </div>
                </div>

                <div className="submit-form__section">
                  <h2 className="submit-form__section-title">Additional details</h2>
                  <p className="submit-form__section-sub">All optional. Helps us identify patterns.</p>

                  <div className="submit-form__row">
                    <div className="submit-form__field">
                      <label className="submit-form__label">Amount lost (₹)</label>
                      <input
                        type="number"
                        className="submit-form__input"
                        placeholder="0 if no money lost"
                        min="0"
                        value={form.amount_lost}
                        onChange={e => update('amount_lost', e.target.value)}
                      />
                    </div>

                    <div className="submit-form__field">
                      <label className="submit-form__label">Reported to authorities?</label>
                      <select
                        className="submit-form__select"
                        value={form.reported_to_police}
                        onChange={e => update('reported_to_police', e.target.value)}
                      >
                        <option value="">Select</option>
                        <option value="yes">Yes</option>
                        <option value="no">No</option>
                        <option value="planning_to">Planning to</option>
                      </select>
                    </div>
                  </div>

                  <div className="submit-form__row">
                    <div className="submit-form__field">
                      <label className="submit-form__label">City</label>
                      <input
                        type="text"
                        className="submit-form__input"
                        placeholder="e.g. Mumbai"
                        value={form.city}
                        onChange={e => update('city', e.target.value)}
                      />
                    </div>

                    <div className="submit-form__field">
                      <label className="submit-form__label">State</label>
                      <select
                        className="submit-form__select"
                        value={form.state}
                        onChange={e => update('state', e.target.value)}
                      >
                        <option value="">Select state</option>
                        {STATES.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="submit-form__section">
                  <h2 className="submit-form__section-title">Your details</h2>
                  <p className="submit-form__section-sub">Never displayed publicly. Only used if we need to follow up.</p>

                  <div className="submit-form__row">
                    <div className="submit-form__field">
                      <label className="submit-form__label">Your name</label>
                      <input
                        type="text"
                        className="submit-form__input"
                        placeholder="First name or leave blank"
                        value={form.submitter_name}
                        onChange={e => update('submitter_name', e.target.value)}
                      />
                    </div>

                    <div className="submit-form__field">
                      <label className="submit-form__label">Email address</label>
                      <input
                        type="email"
                        className="submit-form__input"
                        placeholder="Optional"
                        value={form.submitter_email}
                        onChange={e => update('submitter_email', e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className={`submit-form__consent ${errors.consent ? 'submit-form__field--error' : ''}`}>
                  <label className="submit-form__checkbox-label">
                    <input
                      type="checkbox"
                      checked={form.consent}
                      onChange={e => update('consent', e.target.checked)}
                    />
                    <span>
                      I confirm this is a genuine experience. I understand my submission
                      will be reviewed before publication and my personal details will
                      never be shared publicly.
                    </span>
                  </label>
                  {errors.consent && <p className="submit-form__error">{errors.consent}</p>}
                </div>

                {status === 'error' && (
                  <div className="submit-form__api-error">
                    <Icon name="warning" size={16} />
                    Something went wrong. Please try again or email us directly at hello@myfactree.org
                  </div>
                )}

                <button
                  type="submit"
                  className="submit-form__btn"
                  disabled={status === 'submitting'}
                >
                  {status === 'submitting' ? (
                    <><span className="submit-form__spinner" /> Submitting...</>
                  ) : (
                    <>Submit your report <Icon name="arrow" size={16} /></>
                  )}
                </button>
              </form>

              <aside className="submit-page__sidebar">
                <div className="submit-sidebar__card">
                  <span className="submit-sidebar__icon">🔒</span>
                  <h3>Your privacy matters</h3>
                  <p>Your name and contact details are never published. We only display what you explicitly share in the description.</p>
                </div>
                <div className="submit-sidebar__card">
                  <span className="submit-sidebar__icon">✍️</span>
                  <h3>Editorial review</h3>
                  <p>Every submission is reviewed by our team before going live. We may lightly edit for clarity but never change the facts.</p>
                </div>
                <div className="submit-sidebar__card submit-sidebar__card--helpline">
                  <h3>Need immediate help?</h3>
                  <a href="tel:1930" className="submit-sidebar__helpline">
                    <span>1930</span>
                    <small>National Cybercrime Helpline</small>
                  </a>
                </div>
              </aside>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

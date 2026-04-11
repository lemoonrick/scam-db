import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import './SpotTheScam.css'

const EMBED_URL = 'https://spot-the-scam-ebon.vercel.app/'

export default function SpotTheScam() {
  const iframeRef = useRef(null)
  const [loaded, setLoaded] = useState(false)

  return (
    <section className="spot-section">
      <div className="container">
        <motion.div
          className="spot__header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="spot__label">
            <span className="spot__label-dot" />
            Interactive Tool
          </div>
          <h2 className="spot__title">
            Can you <span className="spot__title-highlight">spot the scam?</span>
          </h2>
          <p className="spot__subtitle">
            Put your scam-detection skills to the test. Real scenarios, real tactics — see if you can tell what's genuine from what's fraud.
          </p>
          <a
            href={EMBED_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="spot__launch-btn"
          >
            <i className="fa-solid fa-arrow-up-right-from-square" />
            Open full app
          </a>
        </motion.div>

        <motion.div
          className="spot__embed-wrap"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          {!loaded && (
            <div className="spot__loading">
              <div className="spot__loading-spinner" />
              <p>Loading interactive tool...</p>
            </div>
          )}
          <iframe
            ref={iframeRef}
            src={EMBED_URL}
            className={`spot__iframe ${loaded ? 'spot__iframe--loaded' : ''}`}
            title="Spot the Scam — Interactive Quiz"
            onLoad={() => setLoaded(true)}
            loading="lazy"
          />
        </motion.div>

        <p className="spot__attribution">
          Built by <a href="https://myfactree.org" target="_blank" rel="noopener noreferrer">myfactree.org</a> as a free media literacy tool.
        </p>
      </div>
    </section>
  )
}

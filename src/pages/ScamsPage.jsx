import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import ScamGrid from '../components/sections/ScamGrid'
import './ScamsPage.css'

export default function ScamsPage() {
  const [searchParams] = useSearchParams()
  const initialQuery = searchParams.get('q') || ''

  return (
    <div className="scams-page">
      <div className="scams-page__hero">
        <div className="container">
          <motion.div
            className="scams-page__hero-inner"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="scams-page__title">Scam Database</h1>
            <p className="scams-page__subtitle">
              Every scam documented, explained, and fact-checked. Search, filter, and
              learn — so you're never caught off guard.
            </p>
          </motion.div>
        </div>
      </div>

      <ScamGrid showTitle={false} showSearch={true} initialQuery={initialQuery} />
    </div>
  )
}

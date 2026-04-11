import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import ScamCard from '../ui/ScamCard';
import CategoryFilter from '../ui/CategoryFilter';
import SearchBar from '../ui/SearchBar';
import Icon from '../ui/Icons';
import { useFilteredScams, useCategories } from '../../hooks/useScams';
import './ScamGrid.css';

export default function ScamGrid({
  showSearch = false,
  showTitle = true,
  initialQuery = '',
  limit,
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState('All');
  const [severity, setSeverity] = useState('All');

  const categories = useCategories();
  const { scams, loading } = useFilteredScams({ query, category, severity });

  const displayedScams = limit ? scams.slice(0, limit) : scams;

  return (
    <section className="scam-grid-section">
      <div className="container">
        {showTitle && (
          <div className="scam-grid__header">
            <div>
              <h2 className="scam-grid__title">Scam Database</h2>
              <p className="scam-grid__subtitle">
                Browse all documented scams. Click any card to learn more.
              </p>
            </div>
            <Link to="/scams" className="scam-grid__view-all">
              View all scams
              <Icon name="arrow" size={15} />
            </Link>
          </div>
        )}

        {showSearch && (
          <div className="scam-grid__search">
            <SearchBar size="md" initialValue={query} onSearch={setQuery} />
          </div>
        )}

        <div className="scam-grid__filters">
          <div className="scam-grid__filter-row">
            <Icon name="filter" size={15} color="var(--color-text-tertiary)" />
            <CategoryFilter
              categories={categories}
              selected={category}
              onSelect={setCategory}
            />
          </div>

          <div className="scam-grid__severity-row">
            {['All', 'high', 'medium', 'low'].map((s) => (
              <button
                key={s}
                className={`scam-grid__severity-btn scam-grid__severity-btn--${s} ${severity === s ? 'scam-grid__severity-btn--active' : ''}`}
                onClick={() => setSeverity(s)}
              >
                {s === 'All'
                  ? 'All Risk'
                  : s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="scam-grid__skeleton">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="scam-grid__skeleton-card skeleton" />
            ))}
          </div>
        ) : scams.length === 0 ? (
          <motion.div
            className="scam-grid__empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <span className="scam-grid__empty-icon">🔍</span>
            <h3>No scams found</h3>
            <p>Try a different search term or clear your filters.</p>
            <button
              className="scam-grid__reset"
              onClick={() => {
                setQuery('');
                setCategory('All');
                setSeverity('All');
              }}
            >
              Clear all filters
            </button>
          </motion.div>
        ) : (
          // <AnimatePresence mode="wait">
          //   <div className="scam-grid__grid">
          //     {scams.map((scam, i) => (
          //       <ScamCard key={scam.id} scam={scam} index={i} />
          //     ))}
          //   </div>
          // </AnimatePresence>

          <AnimatePresence mode="wait">
            <div className="scam-grid__grid">
              {/* Map over displayedScams instead of scams */}
              {displayedScams.map((scam, i) => (
                <ScamCard key={scam.id} scam={scam} index={i} />
              ))}
            </div>
          </AnimatePresence>
        )}

        {!showSearch && !loading && scams.length > 0 && (
          <div className="scam-grid__bottom">
            <Link to="/scams" className="scam-grid__browse-btn">
              Browse all {scams.length} scams
              <Icon name="arrow" size={16} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

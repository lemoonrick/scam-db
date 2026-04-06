import { motion } from 'framer-motion'
import './CategoryFilter.css'

export default function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <div className="category-filter" role="group" aria-label="Filter by category">
      {categories.map((cat) => {
        const isActive = selected === cat
        return (
          <button
            key={cat}
            className={`category-filter__btn ${isActive ? 'category-filter__btn--active' : ''}`}
            onClick={() => onSelect(cat)}
            aria-pressed={isActive}
          >
            {isActive && (
              <motion.span
                className="category-filter__bg"
                layoutId="cat-active"
                transition={{ type: 'spring', stiffness: 400, damping: 35 }}
              />
            )}
            <span className="category-filter__label">{cat}</span>
          </button>
        )
      })}
    </div>
  )
}

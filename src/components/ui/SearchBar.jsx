import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Icon from './Icons'
import { SUGGESTED_QUERIES } from '../../utils/helpers'
import './SearchBar.css'

export default function SearchBar({ initialValue = '', onSearch, autoFocus = false, size = 'lg' }) {
  const [value, setValue] = useState(initialValue)
  const [isFocused, setIsFocused] = useState(false)
  const inputRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => { setValue(initialValue) }, [initialValue])

  useEffect(() => {
    if (autoFocus && inputRef.current) inputRef.current.focus()
  }, [autoFocus])

  function handleSubmit(e) {
    e.preventDefault()
    const q = value.trim()
    if (!q) return
    if (onSearch) { onSearch(q) } else { navigate(`/scams?q=${encodeURIComponent(q)}`) }
    setIsFocused(false)
  }

  function handleSuggestion(suggestion) {
    setValue(suggestion)
    setIsFocused(false)
    if (onSearch) { onSearch(suggestion) } else { navigate(`/scams?q=${encodeURIComponent(suggestion)}`) }
  }

  function handleClear() {
    setValue('')
    inputRef.current?.focus()
    if (onSearch) onSearch('')
  }

  return (
    <div className={`search-bar search-bar--${size}`}>
      <form
        className={`search-bar__form ${isFocused ? 'search-bar__form--focused' : ''}`}
        onSubmit={handleSubmit}
      >
        <div className="search-bar__icon">
          <Icon name="search" size={size === 'lg' ? 20 : 17} />
        </div>
        <input
          ref={inputRef}
          type="text"
          className="search-bar__input"
          placeholder="Search scams, keywords, or categories..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 150)}
          aria-label="Search scams"
        />
        <AnimatePresence>
          {value && (
            <motion.button
              type="button"
              className="search-bar__clear"
              onClick={handleClear}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.12 }}
              aria-label="Clear"
            >
              <Icon name="close" size={14} />
            </motion.button>
          )}
        </AnimatePresence>
        <button type="submit" className="search-bar__submit">
          Search
          <Icon name="arrow" size={14} />
        </button>
      </form>

      <AnimatePresence>
        {isFocused && !value && (
          <motion.div
            className="search-bar__suggestions"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
          >
            <p className="search-bar__suggestions-label">Try searching for</p>
            <div className="search-bar__chips">
              {SUGGESTED_QUERIES.map((q) => (
                <button
                  key={q}
                  type="button"
                  className="search-bar__chip"
                  onMouseDown={() => handleSuggestion(q)}
                >
                  {q}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

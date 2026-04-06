/**
 * useScams hook
 *
 * Single source of truth for all scam data.
 * Currently reads from local JSON.
 *
 * TO MIGRATE TO WORDPRESS ACF REST API LATER:
 * 1. Set USE_API to true
 * 2. Each WP scam post needs these ACF fields:
 *    slug, category, severity, short_description, how_it_works,
 *    red_flags (repeater), what_to_do (repeater), reported_cases, tags
 * 3. Nothing in any component changes — only this file.
 */

import { useState, useEffect, useMemo } from 'react'
import scamsData from '../data/scams.json'

const USE_API = false
const API_ENDPOINT = 'https://myfactree.org/wp-json/wp/v2/scams?per_page=100'

async function fetchScamsFromAPI() {
  const response = await fetch(API_ENDPOINT)
  if (!response.ok) throw new Error('Failed to fetch scams from API')
  const posts = await response.json()
  return posts.map((post) => ({
    id: String(post.id),
    slug: post.slug,
    title: post.title.rendered,
    category: post.acf.category,
    severity: post.acf.severity,
    short_description: post.acf.short_description,
    how_it_works: post.acf.how_it_works,
    red_flags: post.acf.red_flags || [],
    what_to_do: post.acf.what_to_do || [],
    reported_cases: post.acf.reported_cases || 0,
    tags: post.acf.tags || [],
  }))
}

export function useScams() {
  const [scams, setScams] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        setLoading(true)
        const data = USE_API ? await fetchScamsFromAPI() : scamsData
        if (!cancelled) { setScams(data); setError(null) }
      } catch (err) {
        if (!cancelled) setError(err.message)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [])

  return { scams, loading, error }
}

export function useScamBySlug(slug) {
  const { scams, loading, error } = useScams()
  const scam = useMemo(
    () => scams.find((s) => s.slug === slug) || null,
    [scams, slug]
  )
  return { scam, loading, error }
}

export function useFilteredScams({ query = '', category = 'All', severity = 'All' } = {}) {
  const { scams, loading, error } = useScams()
  const filtered = useMemo(() => {
    return scams.filter((scam) => {
      const matchesQuery =
        !query ||
        scam.title.toLowerCase().includes(query.toLowerCase()) ||
        scam.short_description.toLowerCase().includes(query.toLowerCase()) ||
        scam.tags.some((tag) => tag.toLowerCase().includes(query.toLowerCase()))
      const matchesCategory = category === 'All' || scam.category === category
      const matchesSeverity = severity === 'All' || scam.severity === severity
      return matchesQuery && matchesCategory && matchesSeverity
    })
  }, [scams, query, category, severity])
  return { scams: filtered, loading, error }
}

export function useCategories() {
  const { scams } = useScams()
  return useMemo(() => ['All', ...new Set(scams.map((s) => s.category))], [scams])
}

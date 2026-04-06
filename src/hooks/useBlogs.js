/**
 * useBlogs hook
 * Fetches latest 4 posts from myfactree.org WordPress REST API.
 * Falls back to placeholder data if API is unavailable (e.g. during development).
 */

import { useState, useEffect } from 'react'

const BLOG_API = 'https://myfactree.org/wp-json/wp/v2/posts?per_page=4&_embed'

const FALLBACK_POSTS = [
  {
    id: 1,
    slug: 'how-to-spot-deepfake-scams',
    title: 'How to Spot Deepfake Scams in 2024',
    excerpt: 'AI-generated videos are being used to impersonate politicians and business leaders. Here is what to look for.',
    date: '2024-11-12',
    link: 'https://myfactree.org',
    featured_image: null,
    category: 'Media Literacy',
  },
  {
    id: 2,
    slug: 'upi-safety-guide',
    title: 'The Complete UPI Safety Guide for Indian Users',
    excerpt: 'UPI fraud is at an all-time high. This step-by-step guide will help you transact safely and spot tricks scammers use.',
    date: '2024-10-28',
    link: 'https://myfactree.org',
    featured_image: null,
    category: 'Financial Safety',
  },
  {
    id: 3,
    slug: 'digital-arrest-explainer',
    title: 'What is a Digital Arrest Scam? A Full Explainer',
    excerpt: 'Fake police officers are using video calls to extort money from terrified victims. We break down exactly how it works.',
    date: '2024-10-15',
    link: 'https://myfactree.org',
    featured_image: null,
    category: 'Awareness',
  },
  {
    id: 4,
    slug: 'protecting-elderly-parents-online',
    title: 'Protecting Your Parents from Online Scams',
    excerpt: 'Older adults are disproportionately targeted by scammers. Here is a practical guide to have with your family.',
    date: '2024-09-30',
    link: 'https://myfactree.org',
    featured_image: null,
    category: 'Family Safety',
  },
]

function mapWPPost(post) {
  const featuredImage = post._embedded?.['wp:featuredmedia']?.[0]?.source_url || null
  const category = post._embedded?.['wp:term']?.[0]?.[0]?.name || 'General'
  return {
    id: post.id,
    slug: post.slug,
    title: post.title.rendered.replace(/&#8217;/g, "'").replace(/&amp;/g, '&'),
    excerpt: post.excerpt.rendered.replace(/<[^>]+>/g, '').replace(/\[&hellip;\]/g, '...').trim(),
    date: post.date,
    link: post.link,
    featured_image: featuredImage,
    category,
  }
}

export function useBlogs() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    async function fetchPosts() {
      try {
        setLoading(true)
        const response = await fetch(BLOG_API)
        if (!response.ok) throw new Error('Blog API unavailable')
        const data = await response.json()
        if (!cancelled) { setPosts(data.map(mapWPPost)); setError(null) }
      } catch (err) {
        // Fall back to placeholders during development
        if (!cancelled) { setPosts(FALLBACK_POSTS); setError(null) }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    fetchPosts()
    return () => { cancelled = true }
  }, [])

  return { posts, loading, error }
}

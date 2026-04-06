import { motion } from 'framer-motion'
import BlogCard from '../ui/BlogCard'
import { useBlogs } from '../../hooks/useBlogs'
import './LatestBlogs.css'

export default function LatestBlogs() {
  const { posts, loading } = useBlogs()

  return (
    <section className="blogs-section">
      <div className="container">
        <motion.div
          className="blogs__header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <p className="blogs__eyebrow">From the blog</p>
            <h2 className="blogs__title">Latest from myfactree.org</h2>
            <p className="blogs__subtitle">
              In-depth articles, explainers, and guides on media literacy and digital safety.
            </p>
          </div>
          <a
            href="https://myfactree.org/blog"
            target="_blank"
            rel="noopener noreferrer"
            className="blogs__all-link"
          >
            View all articles ↗
          </a>
        </motion.div>

        {loading ? (
          <div className="blogs__skeleton">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="blogs__skeleton-card skeleton" />
            ))}
          </div>
        ) : (
          <div className="blogs__grid">
            {posts.map((post, i) => (
              <BlogCard key={post.id} post={post} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

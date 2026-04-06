import { motion } from 'framer-motion'
import Icon from './Icons'
import { formatDate, truncate } from '../../utils/helpers'
import './BlogCard.css'

export default function BlogCard({ post, index = 0 }) {
  return (
    <motion.a
      href={post.link}
      target="_blank"
      rel="noopener noreferrer"
      className="blog-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      aria-label={`Read: ${post.title}`}
    >
      <div className="blog-card__image-wrap">
        {post.featured_image ? (
          <img src={post.featured_image} alt={post.title} className="blog-card__image" loading="lazy" />
        ) : (
          <div className="blog-card__placeholder">📰</div>
        )}
      </div>

      <div className="blog-card__body">
        <div className="blog-card__meta">
          <span className="blog-card__category">{post.category}</span>
          <span className="blog-card__date">
            <Icon name="calendar" size={11} />
            {formatDate(post.date)}
          </span>
        </div>
        <h3 className="blog-card__title">{post.title}</h3>
        <p className="blog-card__excerpt">{truncate(post.excerpt, 100)}</p>
      </div>

      <div className="blog-card__footer">
        <span className="blog-card__read">
          Read on myfactree.org
          <Icon name="external-link" size={12} />
        </span>
      </div>
    </motion.a>
  )
}

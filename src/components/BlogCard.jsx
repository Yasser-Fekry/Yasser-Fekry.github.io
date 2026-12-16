// src/components/BlogCard.jsx
import { Link } from 'react-router-dom';
import { LucideArrowUpRight, LucideFileText } from 'lucide-react';
import CardImage from './CardImage';
import '../styles/blog-page.css';

export default function BlogCard({ post, topic }) {
  const { slug, cardTitle, readTime, image, date, excerpt, tags } = post;

  return (
    <article className="blog-card">
      <Link to={`/blog/${slug}`} className="blog-card__link">
        <CardImage src={image}>
          {!image && (
            <div className="card-media__placeholder" aria-hidden="true">
              <LucideFileText size={30} />
            </div>
          )}
        </CardImage>

        <div className="blog-card__body">
          <div className="blog-card__meta">
            <span className="blog-card__topic">{topic}</span>
            {date && <time className="blog-card__date">{date}</time>}
          </div>
          <h2 className="blog-card__title">{cardTitle}</h2>
          {excerpt && <p className="blog-card__desc">{excerpt}</p>}
          <div className="blog-card__footer">
            {tags.length > 0 && (
              <div className="blog-card__tags" aria-label="Article tags">
                {tags.slice(0, 3).map((tag) => (
                  <span className="blog-card__tag" key={tag}>{tag}</span>
                ))}
              </div>
            )}
            <span className="blog-card__read">
              {readTime || '1 min read'}
              <LucideArrowUpRight size={16} aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

// src/pages/BlogPost.jsx
import { useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { ArrowLeft, CalendarDays } from 'lucide-react';
import { getPostBySlug } from '../utils/mdLoader';
import '../styles/blog.css';
import '../styles/blog-page.css';


const SITE_NAME = 'My-Blog';

// Open external links in a new tab; keep internal links in the SPA.
const markdownComponents = {
  a: ({ href = '', children }) => {
    const isExternal = /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        {...(isExternal && { target: '_blank', rel: 'noopener noreferrer' })}
      >
        {children}
      </a>
    );
  },
};

function BackLink() {
  return (
    <Link
      to="/blog"
      className="blog-back"
    >
      <ArrowLeft size={16} aria-hidden="true" />
      Back to posts
    </Link>
  );
}

function PostNotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 text-center">
      <h1 className="mb-4 text-2xl">Post not found</h1>
      <p className="mb-6 text-text-dim">
        This post may have been moved or removed.
      </p>
      <BackLink />
    </main>
  );
}

export default function BlogPost() {
  const { slug } = useParams();
  const post = useMemo(() => getPostBySlug(slug), [slug]);

  // Page title + reset scroll when navigating between posts
  useEffect(() => {
    if (!post) {
      document.title = `Not found | ${SITE_NAME}`;
    } else {
      // Uses the real title only (never the file name)
      document.title = post.title ? `${post.title} | ${SITE_NAME}` : SITE_NAME;
    }
    window.scrollTo(0, 0);
  }, [post]);

  if (!post) return <PostNotFound />;

  const firstImageMatch = post.content.match(/!\[[^\]]*\]\(\s*<?([^)\s>]+)/);
  const firstImageOffset = firstImageMatch?.index;
  const hasHeader = Boolean(post.title || (post.date && !firstImageMatch));
  const postMarkdownComponents = firstImageMatch && post.date
    ? {
        ...markdownComponents,
        img: ({ node, ...imageProps }) => (
          <>
            <img {...imageProps} />
            {node?.position?.start?.offset === firstImageOffset && (
              <time
                className="blog-post-date-card"
                dateTime={new Date(post.timestamp).toISOString().slice(0, 10)}
              >
                <CalendarDays size={16} aria-hidden="true" />
                <span>{post.date}</span>
              </time>
            )}
          </>
        ),
      }
    : markdownComponents;

  return (
    <main className="blog-post-page mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <BackLink />

      {hasHeader && (
        <header className="blog-post-header">
          {post.date && !firstImageMatch && (
            <p className="mb-3 font-mono text-xs text-text-dim">{post.date}</p>
          )}
          {post.title && (
            <h1 className="blog-post-title">{post.title}</h1>
          )}
        </header>
      )}

      <article className="blog-content">
        <ReactMarkdown components={postMarkdownComponents}>{post.content}</ReactMarkdown>
      </article>
    </main>
  );
}

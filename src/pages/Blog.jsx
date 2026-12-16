// src/pages/Blog.jsx
import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  LucideBookOpen,
  LucideChevronLeft,
  LucideChevronRight,
  LucideClock3,
  LucideFolder,
  LucideSearch,
  LucideX,
} from 'lucide-react';
import {
  getAllPosts,
  getFolders,
  getFolder,
  getPostsByFolder,
} from '../utils/mdLoader';
import BlogCard from '../components/BlogCard';
import '../styles/blog.css';      // theme tokens (colors, fonts)
import '../styles/blog-page.css'; // page, cards, pagination

const ITEMS_PER_PAGE = 9;

export default function Blog() {
  const [searchParams] = useSearchParams();
  const folderSlug = searchParams.get('folder');
  const activeFolder = folderSlug ? getFolder(folderSlug) : null;
  const folders = getFolders();
  const allPosts = getAllPosts();
  const [searchQuery, setSearchQuery] = useState('');
  const [pageState, setPageState] = useState({ key: '', page: 1 });
  const pageKey = `${folderSlug || 'all'}::${searchQuery}`;
  const currentPage = pageState.key === pageKey ? pageState.page : 1;
  const setCurrentPage = (nextPage) => {
    const page = pageState.key === pageKey ? pageState.page : 1;
    setPageState({
      key: pageKey,
      page: typeof nextPage === 'function' ? nextPage(page) : nextPage,
    });
  };
  const normalizedQuery = searchQuery.trim().toLocaleLowerCase();
  const matchingPosts = (folderSlug ? getPostsByFolder(folderSlug) : allPosts)
    .filter((post) => {
      if (!normalizedQuery) return true;

      const topic = post.folder ? getFolder(post.folder)?.cardTitle : 'General';
      const searchableText = [
        post.cardTitle,
        post.excerpt,
        topic,
        ...post.tags,
      ]
        .join(' ')
        .toLocaleLowerCase();

      return searchableText.includes(normalizedQuery);
    });

  const totalPages = Math.ceil(matchingPosts.length / ITEMS_PER_PAGE) || 1;
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentPosts = matchingPosts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  const totalReadingMinutes = allPosts.reduce((total, post) => {
    const minutes = Number.parseInt(String(post.readTime), 10);
    return total + (Number.isFinite(minutes) ? minutes : 0);
  }, 0);
  const averageReadMinutes = allPosts.length
    ? Math.round(totalReadingMinutes / allPosts.length)
    : 0;

  return (
    <div className="blog-page">
      <div className="blog-container">
        <header className="blog-header">
          {activeFolder ? (
            <>
              <Link to="/blog" className="blog-back">
                <LucideChevronLeft size={14} /> All articles
              </Link>
              <h1 className="blog-title">{activeFolder.cardTitle}</h1>
              {activeFolder.description && (
                <p className="blog-subtitle">{activeFolder.description}</p>
              )}
            </>
          ) : (
            <h1 className="blog-title">My-Blog</h1>
          )}

          <section className="blog-discovery" aria-label="Find articles">
            <div className="blog-search">
              <div className="blog-search__field">
                <LucideSearch size={19} aria-hidden="true" />
                <label className="sr-only" htmlFor="blog-search-input">
                  Search articles
                </label>
                <input
                  id="blog-search-input"
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search articles, topics, or keywords..."
                  aria-controls="blog-articles"
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="blog-search-clear"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                  >
                    <LucideX size={17} />
                  </button>
                )}
              </div>

              <section className="blog-stats-card" aria-label="Blog statistics">
                <div className="blog-stat-item">
                  <LucideBookOpen size={18} aria-hidden="true" />
                  <div>
                    <strong>{allPosts.length}</strong>
                    <span>Articles</span>
                  </div>
                </div>
                <div className="blog-stat-item">
                  <LucideFolder size={18} aria-hidden="true" />
                  <div>
                    <strong>{folders.length}</strong>
                    <span>Topics</span>
                  </div>
                </div>
                <div className="blog-stat-item">
                  <LucideClock3 size={18} aria-hidden="true" />
                  <div>
                    <strong>{averageReadMinutes} min</strong>
                    <span>Average read</span>
                  </div>
                </div>
              </section>
            </div>

            <nav className="blog-topic-filters" aria-label="Filter articles by topic">
              <Link
                to="/blog"
                className={`blog-topic-filter${!folderSlug ? ' is-active' : ''}`}
                aria-current={!folderSlug ? 'page' : undefined}
              >
                All articles <span>{allPosts.length}</span>
              </Link>
              {folders.map((folder) => (
                <Link
                  key={folder.slug}
                  to={`/blog?folder=${encodeURIComponent(folder.slug)}`}
                  className={`blog-topic-filter${folderSlug === folder.slug ? ' is-active' : ''}`}
                  aria-current={folderSlug === folder.slug ? 'page' : undefined}
                >
                  {folder.cardTitle} <span>{folder.count}</span>
                </Link>
              ))}
            </nav>
          </section>
        </header>

        {folderSlug && !activeFolder ? (
          <p className="blog-empty">This topic could not be found.</p>
        ) : (
          <>
            <div className="blog-results-heading">
              <h2>{activeFolder ? `${activeFolder.cardTitle} articles` : 'All articles'}</h2>
              <p aria-live="polite">
                {matchingPosts.length} {matchingPosts.length === 1 ? 'result' : 'results'}
                {normalizedQuery && <> for “{searchQuery.trim()}”</>}
              </p>
            </div>

            {currentPosts.length > 0 ? (
              <div className="blog-grid" id="blog-articles">
                {currentPosts.map((post) => (
                  <BlogCard
                    key={post.slug}
                    post={post}
                    topic={post.folder ? getFolder(post.folder)?.cardTitle : 'General'}
                  />
                ))}
              </div>
            ) : (
              <div className="blog-empty" role="status">
                <LucideSearch size={24} aria-hidden="true" />
                <h2>No articles found</h2>
                <p>Try another keyword or choose a different topic.</p>
                {folderSlug && <Link to="/blog">Browse all articles</Link>}
              </div>
            )}
          </>
        )}

        {totalPages > 1 && (
          <nav className="pagination" aria-label="Pagination">
            <button
              type="button"
              className="page-nav"
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              aria-label="Previous page"
            >
              <LucideChevronLeft size={18} />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                type="button"
                className={`page-btn${currentPage === page ? ' page-btn--active' : ''}`}
                onClick={() => setCurrentPage(page)}
                aria-current={currentPage === page ? 'page' : undefined}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              className="page-nav"
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              aria-label="Next page"
            >
              <LucideChevronRight size={18} />
            </button>
          </nav>
        )}
      </div>
    </div>
  );
}

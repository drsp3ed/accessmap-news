import Link from 'next/link'
import { PostCard } from 'nextra-theme-blog'
import { getPosts, getTags } from './get-posts'

export const metadata = {
  title: 'Blog – AccessMap',
  description:
    'Latest updates, insights, and stories from the accessibility community.',
}

export default async function PostsPage() {
  const tags = await getTags()
  const posts = await getPosts()
  const allTags = Object.create(null)
  for (const tag of tags) {
    allTags[tag] ??= 0
    allTags[tag] += 1
  }

  return (
    <div className="posts-page">
      <header className="posts-header">
        <h1>Blog & Updates</h1>
        <p>Stay informed about our progress and new features.</p>
      </header>
      {tags.length > 0 && (
        <div className="tags-row">
          {Object.entries(allTags).map(([tag, count]) => (
            <Link
              key={tag}
              href={`/tags/${encodeURIComponent(tag)}`}
              className="tag-pill"
            >
              {tag} ({count})
            </Link>
          ))}
        </div>
      )}
      <div className="posts-grid">
        {posts.map((post) => (
          <PostCard key={post.route} post={post} />
        ))}
      </div>
      <style jsx>{`
        .posts-page {
          max-width: 720px;
          margin: 0 auto;
          padding: 2rem 1.5rem 4rem;
        }
        .posts-header {
          margin-bottom: 2rem;
        }
        .posts-header h1 {
          font-size: 2rem;
          font-weight: 700;
          color: var(--accessmap-navy);
          margin: 0 0 0.5rem;
        }
        .posts-header p {
          font-size: 1rem;
          color: var(--accessmap-muted);
          margin: 0;
        }
        .tags-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 2rem;
        }
        .tag-pill {
          font-size: 0.875rem;
          padding: 0.35rem 0.75rem;
          background: rgba(13, 148, 136, 0.1);
          color: var(--accessmap-teal);
          border-radius: 9999px;
          text-decoration: none;
        }
        .tag-pill:hover {
          background: rgba(13, 148, 136, 0.2);
        }
        .posts-grid {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
      `}</style>
    </div>
  )
}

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
    </div>
  )
}

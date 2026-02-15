import { PostCard } from 'nextra-theme-blog'
import { getPosts, getTags } from '../../posts/get-posts'

export async function generateMetadata(props) {
  const params = await props.params
  const tag = decodeURIComponent(params.tag)
  return {
    title: `Posts tagged "${tag}" – AccessMap Blog`,
  }
}

export async function generateStaticParams() {
  const allTags = await getTags()
  return [...new Set(allTags)].map((tag) => ({ tag: encodeURIComponent(tag) }))
}

export default async function TagPage(props) {
  const params = await props.params
  const tag = decodeURIComponent(params.tag)
  const posts = await getPosts()
  const filtered = posts.filter((post) =>
    (post.frontMatter.tags || []).includes(tag)
  )

  return (
    <div className="tag-page">
      <h1>Posts tagged &quot;{tag}&quot;</h1>
      <div className="posts-list">
        {filtered.map((post) => (
          <PostCard key={post.route} post={post} />
        ))}
      </div>
    </div>
  )
}

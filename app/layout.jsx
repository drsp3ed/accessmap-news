import { Footer, Layout } from 'nextra-theme-blog'
import { Head } from 'nextra/components'
import { BlogShell } from './blog-client'
import 'nextra-theme-blog/style.css'
import './globals.css'

export const metadata = {
  title: 'AccessMap Blog – Building Accessible Cities',
  description:
    'Follow our progress, read insights, and join the conversation about accessible cities.',
  openGraph: {
    title: 'AccessMap Blog',
    description: 'Making cities accessible for everyone.',
  },
}

// Static nav for the blog – avoids importing nextra/page-map in the layout (which pulls in client-only)
const PAGE_MAP = [
  { route: '/', name: 'index', title: 'Home' },
  { route: '/posts', name: 'posts', title: 'Blog' },
]

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </Head>
      <body>
        <Layout
          footer={
            <Footer
              copyright={
                <>
                  © {new Date().getFullYear()} AccessMap. Building accessible
                  cities.
                </>
              }
              links={[
                { href: 'mailto:founders@accessmap.az', title: 'Contact' },
                { href: '/posts', title: 'Blog' },
                { href: '/rss.xml', title: 'RSS' },
              ]}
            />
          }
        >
          <BlogShell pageMap={PAGE_MAP} />
          {children}
        </Layout>
      </body>
    </html>
  )
}

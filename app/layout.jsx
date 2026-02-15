import { Footer, Layout, Navbar, ThemeSwitch } from 'nextra-theme-blog'
import { Head, Search } from 'nextra/components'
import { getPageMap } from 'nextra/page-map'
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

export default async function RootLayout({ children }) {
  const rawMap = await getPageMap()
  const pageMap = Array.isArray(rawMap) && rawMap.length > 0 ? rawMap : [{ route: '/', name: 'index', title: 'Home' }]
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
          <Navbar pageMap={pageMap} />
          <ThemeSwitch />
          <Search />
          {children}
        </Layout>
      </body>
    </html>
  )
}

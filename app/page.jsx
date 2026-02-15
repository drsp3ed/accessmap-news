import Link from 'next/link'

export const metadata = {
  title: 'AccessMap – Building Accessible Cities',
  description:
    'Making cities accessible for everyone. Follow our blog for updates and insights.',
}

export default function HomePage() {
  return (
    <div className="accessmap-home">
      <section className="hero">
        <p className="tagline">Building Accessible Cities</p>
        <h1 className="hero-title">Making Cities Accessible for Everyone.</h1>
        <p className="hero-subtitle">
          AccessMap is building awareness and transparency around accessibility
          to empower independent mobility.
        </p>
        <div className="hero-cta">
          <Link href="/posts" className="btn btn-primary">
            Visit Our Blog
          </Link>
          <a href="mailto:founders@accessmap.az" className="btn btn-secondary">
            Contact Us
          </a>
        </div>
      </section>

      <section className="stats">
        <div className="stat">
          <span className="stat-value">15%</span>
          <span className="stat-label">
            Of the global population lives with some form of disability.
          </span>
        </div>
        <div className="stat">
          <span className="stat-value">60%</span>
          <span className="stat-label">
            Of accessibility barriers go unreported and unaddressed in urban
            spaces.
          </span>
        </div>
      </section>

      <section className="mission">
        <h2>
          We believe everyone deserves the freedom to navigate their city with
          confidence and dignity.
        </h2>
        <p>
          AccessMap is building a movement to make accessibility information
          transparent, accessible, and actionable. We work with communities,
          institutions, and businesses to create awareness and drive meaningful
          change in urban accessibility.
        </p>
      </section>

      <section className="blog-preview">
        <h2>Stay Connected with Our Journey</h2>
        <p>
          Follow our progress, read insights, and join the conversation about
          accessible cities.
        </p>
        <Link href="/posts" className="btn btn-primary">
          Read Articles & Updates →
        </Link>
      </section>
    </div>
  )
}

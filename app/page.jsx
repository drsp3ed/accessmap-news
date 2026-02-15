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

      <style jsx>{`
        .accessmap-home {
          max-width: 720px;
          margin: 0 auto;
          padding: 2rem 1.5rem 4rem;
        }
        .tagline {
          font-size: 0.875rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--accessmap-teal);
          margin-bottom: 0.5rem;
        }
        .hero-title {
          font-size: clamp(2rem, 5vw, 3rem);
          font-weight: 700;
          letter-spacing: -0.02em;
          line-height: 1.2;
          color: var(--accessmap-navy);
          margin: 0 0 1rem;
        }
        .hero-subtitle {
          font-size: 1.125rem;
          line-height: 1.6;
          color: var(--accessmap-slate);
          margin-bottom: 2rem;
        }
        .hero-cta {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
        }
        .btn {
          display: inline-block;
          padding: 0.75rem 1.5rem;
          font-size: 1rem;
          font-weight: 600;
          border-radius: 0.5rem;
          text-decoration: none;
          transition: background 0.2s, color 0.2s;
        }
        .btn-primary {
          background: var(--accessmap-teal);
          color: white;
        }
        .btn-primary:hover {
          background: var(--accessmap-blue);
        }
        .btn-secondary {
          background: transparent;
          color: var(--accessmap-blue);
          border: 2px solid var(--accessmap-blue);
        }
        .btn-secondary:hover {
          background: var(--accessmap-blue);
          color: white;
        }
        .stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 2rem;
          margin: 4rem 0;
          padding: 2rem 0;
          border-top: 1px solid rgba(15, 23, 42, 0.08);
          border-bottom: 1px solid rgba(15, 23, 42, 0.08);
        }
        [data-theme='dark'] .stats {
          border-color: rgba(248, 250, 252, 0.08);
        }
        .stat-value {
          display: block;
          font-size: 2.5rem;
          font-weight: 700;
          color: var(--accessmap-teal);
          margin-bottom: 0.25rem;
        }
        .stat-label {
          font-size: 0.9375rem;
          line-height: 1.5;
          color: var(--accessmap-muted);
        }
        .mission {
          margin: 4rem 0;
        }
        .mission h2 {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--accessmap-navy);
          margin-bottom: 1rem;
          line-height: 1.4;
        }
        .mission p {
          font-size: 1rem;
          line-height: 1.7;
          color: var(--accessmap-slate);
        }
        .blog-preview {
          margin-top: 4rem;
          padding: 2rem;
          background: rgba(13, 148, 136, 0.06);
          border-radius: 1rem;
          border: 1px solid rgba(13, 148, 136, 0.15);
        }
        [data-theme='dark'] .blog-preview {
          background: rgba(13, 148, 136, 0.12);
          border-color: rgba(13, 148, 136, 0.25);
        }
        .blog-preview h2 {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--accessmap-navy);
          margin-bottom: 0.5rem;
        }
        .blog-preview p {
          font-size: 0.9375rem;
          color: var(--accessmap-slate);
          margin-bottom: 1rem;
        }
      `}</style>
    </div>
  )
}

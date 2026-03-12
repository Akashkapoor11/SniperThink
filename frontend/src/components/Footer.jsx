const LINKS = [
  { label: 'Strategy', href: '#strategy' },
  { label: 'Live Demo', href: '#upload' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      {/* Top divider gradient */}
      <div className="footer-divider" />

      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand-col">
            <div className="footer-logo">
              <div className="footer-logo-mark">🎯</div>
              <span className="gradient-text footer-brand-name">SniperThink</span>
            </div>
            <p className="footer-tagline">
              Precision AI for your entire sales pipeline. Find, reach, and close your ideal customers — faster than ever before.
            </p>
            <div className="footer-live-badge">
              <span className="footer-live-dot" />
              System online · All services running
            </div>
          </div>

          {/* Links */}
          <div className="footer-links-col">
            <p className="footer-col-title">Product</p>
            {LINKS.map((l) => (
              <a key={l.label} href={l.href} className="footer-link">{l.label}</a>
            ))}
          </div>

          {/* Tech */}
          <div className="footer-links-col">
            <p className="footer-col-title">Built With</p>
            {['React 19 + Vite', 'Framer Motion', 'Node.js + Express', 'Bull + Redis'].map((t) => (
              <span key={t} className="footer-tech-item">{t}</span>
            ))}
          </div>

          {/* Contact */}
          <div className="footer-links-col">
            <p className="footer-col-title">Contact</p>
            <a href="mailto:hello@sniperthink.com" className="footer-link">hello@sniperthink.com</a>
            <a href="https://sniperthink.com" className="footer-link" target="_blank" rel="noreferrer">sniperthink.com ↗</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">© 2026 SniperThink. All rights reserved.</p>
          <p className="footer-made">Built for the SniperThink Full Stack Assignment ⚡</p>
        </div>
      </div>

      <style>{`
        .footer {
          background: var(--bg-primary);
          position: relative;
        }
        .footer-divider {
          height: 1px;
          background: linear-gradient(90deg, transparent 0%, rgba(124,111,255,0.3) 30%, rgba(34,211,238,0.3) 70%, transparent 100%);
        }
        .footer > .container {
          padding: 64px 24px 40px;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 48px;
          margin-bottom: 48px;
        }
        .footer-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 16px;
        }
        .footer-logo-mark {
          width: 34px; height: 34px;
          background: linear-gradient(135deg, rgba(124,111,255,0.2), rgba(34,211,238,0.1));
          border: 1px solid rgba(124,111,255,0.25);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1rem;
        }
        .footer-brand-name {
          font-family: 'Syne', sans-serif;
          font-size: 1.2rem;
          font-weight: 800;
        }
        .footer-tagline {
          color: var(--text-muted);
          font-size: 0.88rem;
          line-height: 1.65;
          max-width: 280px;
          margin-bottom: 16px;
        }
        .footer-live-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 5px 14px;
          background: rgba(74,222,128,0.06);
          border: 1px solid rgba(74,222,128,0.18);
          border-radius: 50px;
          font-size: 0.75rem;
          color: rgba(74,222,128,0.9);
          font-weight: 500;
        }
        .footer-live-dot {
          width: 6px; height: 6px;
          background: #4ade80;
          border-radius: 50%;
          box-shadow: 0 0 8px #4ade80;
          animation: pulse-glow 2s ease-in-out infinite;
        }
        .footer-col-title {
          font-size: 0.72rem;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: 16px;
        }
        .footer-link {
          display: block;
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 0.88rem;
          margin-bottom: 10px;
          transition: color 0.2s;
          font-weight: 500;
        }
        .footer-link:hover { color: var(--text-primary); }
        .footer-tech-item {
          display: block;
          color: var(--text-muted);
          font-size: 0.83rem;
          margin-bottom: 8px;
          font-family: 'Space Grotesk', monospace;
        }
        .footer-bottom {
          padding-top: 24px;
          border-top: 1px solid var(--border);
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 8px;
        }
        .footer-copy { color: var(--text-muted); font-size: 0.8rem; }
        .footer-made { color: var(--text-muted); font-size: 0.8rem; }
        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: 1fr 1fr; gap: 32px; }
        }
        @media (max-width: 540px) {
          .footer-grid { grid-template-columns: 1fr; }
          .footer-bottom { flex-direction: column; align-items: flex-start; }
        }
      `}</style>
    </footer>
  );
}

import { motion } from 'framer-motion';

export default function Navbar({ onOpenInterest }) {
  return (
    <motion.nav
      className="navbar"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
    >
      <div className="navbar-inner">
        <div className="navbar-logo">
          <div className="navbar-logo-mark">
            <span>🎯</span>
          </div>
          <span className="gradient-text navbar-brand">SniperThink</span>
        </div>

        <nav className="navbar-links" aria-label="Main navigation">
          <a href="#strategy">Strategy</a>
          <a href="#upload">Live Demo</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="navbar-right">
          <div className="navbar-status">
            <span className="navbar-status-dot" />
            <span>All systems live</span>
          </div>
          <button className="btn-primary navbar-cta" onClick={onOpenInterest} id="nav-cta-btn">
            Get Started ↗
          </button>
        </div>
      </div>

      <style>{`
        .navbar {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 900;
          background: rgba(3, 3, 10, 0.6);
          backdrop-filter: blur(24px) saturate(1.6);
          border-bottom: 1px solid rgba(255,255,255,0.05);
          transition: var(--transition);
        }
        .navbar-inner {
          max-width: 1120px;
          margin: 0 auto;
          padding: 0 28px;
          height: 68px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
        }
        .navbar-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
        }
        .navbar-logo-mark {
          width: 34px; height: 34px;
          background: linear-gradient(135deg, rgba(124,111,255,0.2), rgba(34,211,238,0.1));
          border: 1px solid rgba(124,111,255,0.3);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1rem;
        }
        .navbar-brand {
          font-family: 'Syne', sans-serif;
          font-size: 1.3rem;
          font-weight: 800;
          letter-spacing: -0.02em;
        }
        .navbar-links {
          display: flex;
          align-items: center;
          gap: 36px;
        }
        .navbar-links a {
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 500;
          transition: color 0.2s;
          letter-spacing: 0.01em;
          position: relative;
        }
        .navbar-links a::after {
          content: '';
          position: absolute;
          bottom: -3px; left: 0; right: 0;
          height: 1px;
          background: var(--accent-primary);
          transform: scaleX(0);
          transition: transform 0.2s;
        }
        .navbar-links a:hover { color: var(--text-primary); }
        .navbar-links a:hover::after { transform: scaleX(1); }
        .navbar-right {
          display: flex;
          align-items: center;
          gap: 20px;
        }
        .navbar-status {
          display: flex;
          align-items: center;
          gap: 7px;
          font-size: 0.75rem;
          color: var(--text-muted);
          font-weight: 500;
        }
        .navbar-status-dot {
          width: 6px; height: 6px;
          background: #4ade80;
          border-radius: 50%;
          box-shadow: 0 0 8px #4ade80;
          animation: pulse-glow 2s ease-in-out infinite;
        }
        .navbar-cta { padding: 9px 22px; font-size: 0.875rem; font-weight: 600; }
        @media (max-width: 900px) { .navbar-status { display: none; } }
        @media (max-width: 768px) {
          .navbar-links { display: none; }
          .navbar-cta { padding: 8px 18px; font-size: 0.85rem; }
        }
      `}</style>
    </motion.nav>
  );
}

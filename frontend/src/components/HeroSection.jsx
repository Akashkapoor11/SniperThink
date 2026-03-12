import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const STATS = [
  { value: '10x', label: 'Faster Prospecting', icon: '⚡' },
  { value: '94%', label: 'Targeting Accuracy', icon: '🎯' },
  { value: '3.2x', label: 'Pipeline Growth', icon: '📈' },
  { value: '68%', label: 'Email Open Rate', icon: '✉️' },
];

export default function HeroSection({ onOpenInterest }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);

  return (
    <motion.section ref={ref} className="hero-section" style={{ opacity }}>
      {/* Ambient orbs */}
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />
      <div className="hero-orb hero-orb-3" />

      {/* Orbiting dot */}
      <div className="hero-orbit-ring">
        <div className="hero-orbit-dot" />
      </div>

      <motion.div className="hero-content" style={{ y }}>
        {/* Eyebrow badge */}
        <motion.div
          className="hero-badge-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6, ease: [0.4,0,0.2,1] }}
        >
          <div className="badge">
            <span className="badge-dot" />
            AI‑Powered Sales Intelligence
          </div>
          <div className="hero-eyebrow-line" />
          <span className="hero-version-tag">v2.0 · Now Live</span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
        >
          Stop Guessing.<br />
          <span className="gradient-text">Start Sniping.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          SniperThink transforms your sales pipeline with precision AI targeting,
          turning cold outreach into warm, high-converting conversations — at scale.
        </motion.p>

        {/* CTA row */}
        <motion.div
          className="hero-cta-row"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7 }}
        >
          <button className="btn-primary hero-btn-main" onClick={onOpenInterest} id="hero-cta-btn">
            🚀 Get Early Access
          </button>
          <a href="#strategy" className="btn-secondary" id="hero-learn-btn">
            See How It Works ↓
          </a>
        </motion.div>

        {/* Trust line */}
        <motion.p
          className="hero-trust"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.6 }}
        >
          <span className="hero-trust-dot" />
          Trusted by 200+ sales teams · No credit card required
        </motion.p>

        {/* Stats row */}
        <motion.div
          className="hero-stats"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
        >
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="hero-stat"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 + i * 0.08 }}
            >
              <span className="hero-stat-icon">{stat.icon}</span>
              <span className="hero-stat-value gradient-text">{stat.value}</span>
              <span className="hero-stat-label">{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="scroll-indicator"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
      >
        <div className="scroll-mouse">
          <div className="scroll-wheel" />
        </div>
        <span>Scroll to explore</span>
      </motion.div>

      <style>{`
        .hero-section {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 110px 24px 80px;
          position: relative;
          overflow: hidden;
          text-align: center;
        }
        .hero-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(100px);
          pointer-events: none;
          animation: float 10s ease-in-out infinite;
        }
        .hero-orb-1 {
          width: 700px; height: 700px;
          background: radial-gradient(circle, rgba(124,111,255,0.2) 0%, transparent 70%);
          top: -280px; left: -200px;
          animation-duration: 12s;
        }
        .hero-orb-2 {
          width: 600px; height: 600px;
          background: radial-gradient(circle, rgba(34,211,238,0.12) 0%, transparent 70%);
          bottom: -200px; right: -150px;
          animation-duration: 14s;
          animation-delay: 2s;
        }
        .hero-orb-3 {
          width: 350px; height: 350px;
          background: radial-gradient(circle, rgba(244,114,182,0.1) 0%, transparent 70%);
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          animation-duration: 9s;
          animation-delay: 1s;
        }
        .hero-orbit-ring {
          position: absolute;
          width: 420px; height: 420px;
          border: 1px solid rgba(124,111,255,0.1);
          border-radius: 50%;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
          animation: spin 20s linear infinite;
        }
        .hero-orbit-dot {
          position: absolute;
          width: 8px; height: 8px;
          background: var(--accent-primary);
          border-radius: 50%;
          top: -4px; left: 50%;
          transform: translateX(-50%);
          box-shadow: 0 0 12px var(--accent-primary);
        }
        .hero-content {
          position: relative;
          z-index: 1;
          max-width: 860px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 28px;
        }
        .hero-badge-row {
          display: flex;
          align-items: center;
          gap: 14px;
        }
        .badge-dot {
          width: 6px; height: 6px;
          background: #4ade80;
          border-radius: 50%;
          box-shadow: 0 0 8px #4ade80;
          animation: pulse-glow 2s ease-in-out infinite;
        }
        .hero-eyebrow-line {
          width: 28px; height: 1px;
          background: rgba(255,255,255,0.2);
        }
        .hero-version-tag {
          font-size: 0.78rem;
          color: var(--text-muted);
          letter-spacing: 0.05em;
          font-weight: 500;
        }
        .hero-title {
          font-size: clamp(3.2rem, 7.5vw, 6rem);
          font-weight: 900;
          color: var(--text-primary);
          line-height: 1.0;
          letter-spacing: -0.03em;
        }
        .hero-subtitle {
          font-size: 1.15rem;
          color: var(--text-secondary);
          max-width: 580px;
          line-height: 1.75;
          font-weight: 400;
        }
        .hero-cta-row {
          display: flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
          justify-content: center;
          margin-top: 4px;
        }
        .hero-btn-main {
          padding: 16px 40px;
          font-size: 1rem;
          font-weight: 700;
        }
        .hero-trust {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.82rem;
          color: var(--text-muted);
          letter-spacing: 0.01em;
        }
        .hero-trust-dot {
          width: 5px; height: 5px;
          border-radius: 50%;
          background: var(--accent-green);
          box-shadow: 0 0 8px var(--accent-green);
          flex-shrink: 0;
        }
        .hero-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2px;
          margin-top: 8px;
          width: 100%;
          max-width: 720px;
          background: rgba(255,255,255,0.04);
          border: 1px solid var(--border);
          border-radius: 20px;
          overflow: hidden;
        }
        .hero-stat {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          padding: 24px 16px;
          background: rgba(255,255,255,0.02);
          border-right: 1px solid var(--border);
          transition: background 0.3s;
        }
        .hero-stat:last-child { border-right: none; }
        .hero-stat:hover { background: rgba(124,111,255,0.07); }
        .hero-stat-icon { font-size: 1.1rem; margin-bottom: 2px; }
        .hero-stat-value {
          font-family: 'Syne', sans-serif;
          font-size: 2rem;
          font-weight: 900;
          line-height: 1;
        }
        .hero-stat-label {
          font-size: 0.72rem;
          color: var(--text-muted);
          font-weight: 500;
          letter-spacing: 0.03em;
          text-align: center;
        }
        .scroll-indicator {
          position: absolute;
          bottom: 36px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          color: var(--text-muted);
          font-size: 0.7rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          z-index: 2;
        }
        .scroll-mouse {
          width: 22px; height: 34px;
          border: 1.5px solid rgba(255,255,255,0.18);
          border-radius: 11px;
          display: flex;
          justify-content: center;
          padding-top: 6px;
        }
        .scroll-wheel {
          width: 3px; height: 8px;
          background: var(--accent-primary);
          border-radius: 2px;
          animation: float 2s ease-in-out infinite;
        }
        @media (max-width: 768px) {
          .hero-orbit-ring { width: 280px; height: 280px; }
          .hero-badge-row { flex-wrap: wrap; justify-content: center; }
          .hero-stats { grid-template-columns: repeat(2, 1fr); }
          .hero-stat { border-right: 1px solid var(--border); border-bottom: 1px solid var(--border); }
        }
        @media (max-width: 480px) {
          .hero-stats { grid-template-columns: repeat(2, 1fr); }
          .hero-orbit-ring { display: none; }
        }
      `}</style>
    </motion.section>
  );
}

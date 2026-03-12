import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const animationVariants = {
  slideFromLeft: {
    hidden: { opacity: 0, x: -80, filter: 'blur(4px)' },
    visible: { opacity: 1, x: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: [0.4, 0, 0.2, 1] } },
  },
  slideFromRight: {
    hidden: { opacity: 0, x: 80, filter: 'blur(4px)' },
    visible: { opacity: 1, x: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: [0.4, 0, 0.2, 1] } },
  },
  scaleUp: {
    hidden: { opacity: 0, scale: 0.75, y: 40 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.8, ease: [0.34, 1.56, 0.64, 1] } },
  },
  rotateIn: {
    hidden: { opacity: 0, rotate: -10, y: 60, scale: 0.9 },
    visible: { opacity: 1, rotate: 0, y: 0, scale: 1, transition: { duration: 1.0, ease: [0.4, 0, 0.2, 1] } },
  },
};

export default function StepCard({ step, index, onOpenInterest }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const variant = animationVariants[step.animationType] || animationVariants.slideFromLeft;
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      className="step-card"
      variants={variant}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
      style={{ '--step-color': step.color, '--step-glow': step.glow }}
      id={`step-${step.id}`}
    >
      {/* Hover glow */}
      <div className="step-card-glow" />

      {/* Step number stripe */}
      <div className="step-stripe" style={{ background: step.gradient }} />

      <div className={`step-card-inner ${isEven ? 'step-card-even' : 'step-card-odd'}`}>
        {/* Left: icon + number */}
        <div className="step-icon-col">
          <motion.div
            className="step-icon-box"
            style={{ background: `${step.color}15`, border: `1px solid ${step.color}30` }}
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 3.5 + index * 0.5, ease: 'easeInOut' }}
          >
            <span className="step-icon">{step.icon}</span>
          </motion.div>
          <div className="step-num" style={{ background: step.gradient, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            {step.number}
          </div>
        </div>

        {/* Right: content */}
        <div className="step-content-col">
          <div className="step-tag" style={{ color: step.color, background: `${step.color}12`, borderColor: `${step.color}35` }}>
            {step.subtitle}
          </div>

          <h3 className="step-title">{step.title}</h3>
          <p className="step-desc">{step.description}</p>

          {/* Stats */}
          <div className="step-stats-row">
            {step.stats.map((stat) => (
              <div key={stat.label} className="step-stat-pill" style={{ borderColor: `${step.color}28` }}>
                <span className="step-stat-val" style={{ color: step.color }}>{stat.value}</span>
                <span className="step-stat-lbl">{stat.label}</span>
              </div>
            ))}
          </div>

          <motion.button
            className="step-cta"
            style={{ background: step.gradient }}
            onClick={() => onOpenInterest(step)}
            whileHover={{ scale: 1.04, boxShadow: `0 10px 36px ${step.glow}` }}
            whileTap={{ scale: 0.97 }}
            id={`step-${step.id}-cta`}
          >
            I'm Interested ↗
          </motion.button>
        </div>
      </div>

      <style>{`
        .step-card {
          position: relative;
          background: rgba(255,255,255,0.025);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 24px;
          padding: 0;
          overflow: hidden;
          transition: border-color 0.4s, box-shadow 0.4s;
        }
        .step-card:hover {
          border-color: var(--step-color, rgba(124,111,255,0.3));
          box-shadow: 0 20px 60px rgba(0,0,0,0.3), 0 0 0 1px var(--step-color, transparent)22;
        }
        .step-card-glow {
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse at 20% 50%, var(--step-glow), transparent 60%);
          opacity: 0;
          transition: opacity 0.5s;
          pointer-events: none;
          z-index: 0;
        }
        .step-card:hover .step-card-glow { opacity: 1; }
        .step-stripe {
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          opacity: 0;
          transition: opacity 0.4s;
        }
        .step-card:hover .step-stripe { opacity: 1; }
        .step-card-inner {
          display: flex;
          gap: 44px;
          align-items: center;
          padding: 44px 48px;
          position: relative;
          z-index: 1;
        }
        .step-card-odd { flex-direction: row-reverse; }
        .step-icon-col {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
          flex-shrink: 0;
        }
        .step-icon-box {
          width: 96px; height: 96px;
          border-radius: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2.8rem;
        }
        .step-num {
          font-family: 'Syne', sans-serif;
          font-size: 0.9rem;
          font-weight: 900;
          letter-spacing: 0.08em;
        }
        .step-content-col {
          display: flex;
          flex-direction: column;
          gap: 16px;
          flex: 1;
        }
        .step-tag {
          display: inline-block;
          padding: 4px 14px;
          border-radius: 50px;
          font-size: 0.74rem;
          font-weight: 700;
          border: 1px solid;
          width: fit-content;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }
        .step-title {
          font-family: 'Syne', sans-serif;
          font-size: 1.9rem;
          font-weight: 800;
          color: var(--text-primary);
          line-height: 1.1;
        }
        .step-desc {
          color: var(--text-secondary);
          line-height: 1.75;
          font-size: 0.97rem;
          max-width: 520px;
        }
        .step-stats-row {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }
        .step-stat-pill {
          padding: 10px 20px;
          background: rgba(255,255,255,0.03);
          border: 1px solid;
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          gap: 3px;
          min-width: 80px;
        }
        .step-stat-val {
          font-family: 'Syne', sans-serif;
          font-size: 1.35rem;
          font-weight: 900;
          line-height: 1;
        }
        .step-stat-lbl {
          font-size: 0.72rem;
          color: var(--text-muted);
          font-weight: 500;
          letter-spacing: 0.02em;
        }
        .step-cta {
          align-self: flex-start;
          padding: 12px 28px;
          border: none;
          border-radius: 50px;
          color: white;
          font-family: 'Inter', sans-serif;
          font-size: 0.9rem;
          font-weight: 700;
          cursor: pointer;
          margin-top: 4px;
          letter-spacing: 0.01em;
          box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        }
        @media (max-width: 900px) {
          .step-card-inner { padding: 32px 28px; gap: 28px; }
          .step-title { font-size: 1.5rem; }
        }
        @media (max-width: 768px) {
          .step-card-inner, .step-card-odd { flex-direction: column !important; align-items: flex-start; }
          .step-icon-col { flex-direction: row; }
          .step-desc { max-width: 100%; }
        }
      `}</style>
    </motion.div>
  );
}

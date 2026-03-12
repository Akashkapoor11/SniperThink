import { motion } from 'framer-motion';

export default function ProgressIndicator({ steps, activeStep }) {
  return (
    <div className="progress-indicator" aria-label="Step progress">
      {steps.map((step, index) => (
        <div key={step.id} className="progress-item">
          {index < steps.length - 1 && (
            <div
              className="progress-connector"
              style={{ background: index < activeStep ? step.color : 'rgba(255,255,255,0.08)' }}
            />
          )}
          <motion.div
            className="progress-dot"
            animate={{
              scale: index === activeStep ? 1.3 : 1,
              background: index <= activeStep ? step.color : 'rgba(255,255,255,0.1)',
              boxShadow: index === activeStep ? `0 0 16px ${step.color}` : 'none',
            }}
            transition={{ duration: 0.4 }}
            title={step.title}
          >
            {index < activeStep && (
              <motion.span
                className="progress-check"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', damping: 12 }}
              >✓</motion.span>
            )}
          </motion.div>
          <motion.span
            className="progress-label"
            animate={{ opacity: index === activeStep ? 1 : 0.35 }}
          >
            {step.number}
          </motion.span>
        </div>
      ))}

      <style>{`
        .progress-indicator {
          position: fixed;
          right: 28px;
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0;
          z-index: 100;
        }
        .progress-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          gap: 0;
        }
        .progress-connector {
          width: 1.5px;
          height: 36px;
          transition: background 0.5s;
          flex-shrink: 0;
          order: 2;
        }
        .progress-dot {
          width: 12px; height: 12px;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          order: 1;
          transition: background 0.4s;
          margin: 4px 0;
        }
        .progress-check {
          font-size: 0.5rem;
          color: white;
          font-weight: 900;
        }
        .progress-label {
          font-size: 0.6rem;
          color: var(--text-muted);
          font-weight: 700;
          letter-spacing: 0.05em;
          font-family: 'Syne', sans-serif;
          transition: opacity 0.3s;
          order: 3;
          margin-top: 2px;
        }
        @media (max-width: 900px) { .progress-indicator { display: none; } }
      `}</style>
    </div>
  );
}

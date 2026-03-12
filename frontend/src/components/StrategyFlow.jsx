import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import StepCard from './StepCard';
import ProgressIndicator from './ProgressIndicator';
import strategySteps from '../data/strategySteps';

export default function StrategyFlow({ onOpenInterest }) {
  const [activeStep, setActiveStep] = useState(-1);

  return (
    <section className="strategy-section section" id="strategy">
      <div className="container">
        {/* Header */}
        <div className="strategy-header">
          <div className="badge"><span>⚡</span> Our Process</div>
          <h2 className="strategy-title">
            The SniperThink <span className="gradient-text">Strategy</span>
          </h2>
          <p className="strategy-subtitle">
            Four precision-engineered steps that transform how your team finds, reaches, and closes ideal customers.
          </p>
          <div className="strategy-step-count">
            {strategySteps.map((s, i) => (
              <div key={s.id} className={`strategy-pip ${i === activeStep ? 'active' : ''}`} style={{ ['--pip-color']: s.color }} />
            ))}
          </div>
        </div>

        {/* Cards */}
        <div className="strategy-cards">
          {strategySteps.map((step, index) => (
            <StepWithObserver
              key={step.id}
              step={step}
              index={index}
              onOpenInterest={onOpenInterest}
              onEnterView={() => setActiveStep(index)}
            />
          ))}
        </div>
      </div>

      <ProgressIndicator steps={strategySteps} activeStep={activeStep} />

      <style>{`
        .strategy-section {
          background: linear-gradient(180deg, var(--bg-primary) 0%, var(--bg-secondary) 50%, var(--bg-primary) 100%);
          position: relative;
        }
        .strategy-section::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: radial-gradient(ellipse 60% 50% at 50% 0%, rgba(124,111,255,0.05) 0%, transparent 100%);
          pointer-events: none;
        }
        .strategy-header {
          text-align: center;
          margin-bottom: 80px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
        }
        .strategy-title {
          font-size: clamp(2.2rem, 5vw, 3.6rem);
          color: var(--text-primary);
          letter-spacing: -0.03em;
        }
        .strategy-subtitle {
          color: var(--text-secondary);
          font-size: 1.05rem;
          max-width: 540px;
          line-height: 1.75;
        }
        .strategy-step-count {
          display: flex;
          gap: 8px;
          align-items: center;
          margin-top: 4px;
        }
        .strategy-pip {
          width: 28px; height: 3px;
          background: rgba(255,255,255,0.1);
          border-radius: 2px;
          transition: background 0.4s, width 0.3s;
        }
        .strategy-pip.active {
          background: var(--pip-color);
          width: 48px;
          box-shadow: 0 0 8px var(--pip-color);
        }
        .strategy-cards {
          display: flex;
          flex-direction: column;
          gap: 28px;
        }
      `}</style>
    </section>
  );
}

function StepWithObserver({ step, index, onOpenInterest, onEnterView }) {
  const { ref } = useInView({
    threshold: 0.3,
    onChange: (inView) => { if (inView) onEnterView(); },
  });
  return (
    <div ref={ref}>
      <StepCard step={step} index={index} onOpenInterest={onOpenInterest} />
    </div>
  );
}

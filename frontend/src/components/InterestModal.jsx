import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function InterestModal({ isOpen, onClose, selectedStep }) {
  const [form, setForm] = useState({ name: '', email: '' });
  const [state, setState] = useState('idle'); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    setState('loading');
    setErrorMsg('');
    try {
      await axios.post(`${API_URL}/api/interest`, {
        name: form.name,
        email: form.email,
        step: selectedStep?.title || null,
      });
      setState('success');
    } catch (err) {
      setState('error');
      setErrorMsg(err.response?.data?.error || 'Something went wrong. Please try again.');
    }
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setState('idle');
      setForm({ name: '', email: '' });
      setErrorMsg('');
    }, 300);
  };

  const stepColor = selectedStep?.color || '#6c63ff';
  const stepGlow = selectedStep?.glow || 'rgba(108,99,255,0.4)';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
        >
          <motion.div
            className="interest-modal"
            initial={{ opacity: 0, scale: 0.85, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button className="modal-close" onClick={handleClose} id="modal-close-btn">✕</button>

            {/* Glow accent */}
            <div className="modal-glow" style={{ background: `radial-gradient(circle at top right, ${stepGlow}, transparent 60%)` }} />

            <div className="modal-body">
              {state === 'success' ? (
                <motion.div
                  className="modal-success"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', damping: 20 }}
                >
                  <div className="modal-success-icon">🎉</div>
                  <h3>You're on the list!</h3>
                  <p>We've received your interest and will reach out soon. Get ready to snipe those deals.</p>
                  <button className="btn-primary" onClick={handleClose} style={{ marginTop: 16 }}>
                    Back to Site
                  </button>
                </motion.div>
              ) : (
                <>
                  {selectedStep && (
                    <div className="modal-step-tag" style={{ color: stepColor, background: `${stepColor}18`, borderColor: `${stepColor}40` }}>
                      {selectedStep.icon} {selectedStep.title}
                    </div>
                  )}
                  <h2 className="modal-title">Get Early Access</h2>
                  <p className="modal-subtitle">
                    Join hundreds of sales teams already building with SniperThink.
                  </p>

                  <form onSubmit={handleSubmit} className="interest-form" id="interest-form">
                    <div className="form-group">
                      <label htmlFor="name">Full Name</label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Jane Smith"
                        value={form.name}
                        onChange={handleChange}
                        required
                        disabled={state === 'loading'}
                        style={{ '--focus-color': stepColor }}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Work Email</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="jane@company.com"
                        value={form.email}
                        onChange={handleChange}
                        required
                        disabled={state === 'loading'}
                        style={{ '--focus-color': stepColor }}
                      />
                    </div>

                    {state === 'error' && (
                      <motion.div className="form-error" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        ⚠ {errorMsg}
                      </motion.div>
                    )}

                    <motion.button
                      type="submit"
                      className="form-submit-btn"
                      style={{ background: selectedStep?.gradient || 'linear-gradient(135deg, #6c63ff, #a78bfa)', boxShadow: `0 4px 20px ${stepGlow}` }}
                      disabled={state === 'loading'}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      id="interest-submit-btn"
                    >
                      {state === 'loading' ? (
                        <span className="btn-spinner">
                          <span className="spinner" /> Submitting...
                        </span>
                      ) : (
                        '🚀 Submit Interest'
                      )}
                    </motion.button>
                  </form>
                </>
              )}
            </div>

            <style>{`
              .interest-modal {
                background: rgba(13, 13, 31, 0.95);
                border: 1px solid rgba(255,255,255,0.1);
                border-radius: 28px;
                width: 100%;
                max-width: 460px;
                position: relative;
                overflow: hidden;
              }
              .modal-close {
                position: absolute;
                top: 20px; right: 20px;
                background: rgba(255,255,255,0.06);
                border: none;
                color: var(--text-secondary);
                width: 36px; height: 36px;
                border-radius: 50%;
                cursor: pointer;
                font-size: 0.85rem;
                display: flex; align-items: center; justify-content: center;
                transition: var(--transition);
                z-index: 10;
              }
              .modal-close:hover { background: rgba(255,255,255,0.12); color: var(--text-primary); }
              .modal-glow {
                position: absolute;
                inset: 0;
                pointer-events: none;
                opacity: 0.8;
              }
              .modal-body {
                position: relative;
                z-index: 1;
                padding: 40px;
              }
              .modal-step-tag {
                display: inline-block;
                padding: 4px 14px;
                border-radius: 50px;
                font-size: 0.78rem;
                font-weight: 600;
                border: 1px solid;
                margin-bottom: 16px;
                text-transform: uppercase;
                letter-spacing: 0.06em;
              }
              .modal-title {
                font-size: 2rem;
                color: var(--text-primary);
                margin-bottom: 8px;
              }
              .modal-subtitle {
                color: var(--text-secondary);
                margin-bottom: 28px;
                font-size: 0.95rem;
                line-height: 1.6;
              }
              .interest-form {
                display: flex;
                flex-direction: column;
                gap: 20px;
              }
              .form-group {
                display: flex;
                flex-direction: column;
                gap: 8px;
              }
              .form-group label {
                font-size: 0.85rem;
                font-weight: 600;
                color: var(--text-secondary);
                letter-spacing: 0.03em;
              }
              .form-group input {
                background: rgba(255,255,255,0.04);
                border: 1px solid rgba(255,255,255,0.1);
                border-radius: 12px;
                padding: 14px 18px;
                color: var(--text-primary);
                font-family: 'Inter', sans-serif;
                font-size: 0.95rem;
                outline: none;
                transition: border-color 0.2s, box-shadow 0.2s;
                width: 100%;
              }
              .form-group input:focus {
                border-color: var(--focus-color, #6c63ff);
                box-shadow: 0 0 0 3px color-mix(in srgb, var(--focus-color, #6c63ff) 20%, transparent);
              }
              .form-group input::placeholder { color: var(--text-muted); }
              .form-group input:disabled { opacity: 0.5; }
              .form-error {
                background: rgba(239, 68, 68, 0.1);
                border: 1px solid rgba(239, 68, 68, 0.3);
                border-radius: 10px;
                padding: 12px 16px;
                color: #f87171;
                font-size: 0.85rem;
              }
              .form-submit-btn {
                padding: 15px;
                border: none;
                border-radius: 50px;
                color: white;
                font-family: 'Inter', sans-serif;
                font-size: 1rem;
                font-weight: 700;
                cursor: pointer;
                width: 100%;
                margin-top: 4px;
              }
              .form-submit-btn:disabled { opacity: 0.6; cursor: not-allowed; }
              .btn-spinner {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 8px;
              }
              .spinner {
                width: 18px; height: 18px;
                border: 2px solid rgba(255,255,255,0.3);
                border-top-color: white;
                border-radius: 50%;
                animation: spin 0.7s linear infinite;
              }
              .modal-success {
                display: flex;
                flex-direction: column;
                align-items: center;
                text-align: center;
                gap: 16px;
                padding: 20px 0;
              }
              .modal-success-icon { font-size: 3.5rem; }
              .modal-success h3 {
                font-family: 'Syne', sans-serif;
                font-size: 1.8rem;
                color: var(--text-primary);
              }
              .modal-success p {
                color: var(--text-secondary);
                line-height: 1.6;
              }
            `}</style>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

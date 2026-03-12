import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const FEATURES = [
  { icon: '⚡', label: 'Instant Processing' },
  { icon: '🔒', label: 'Secure Upload' },
  { icon: '🧠', label: 'AI-Powered Analysis' },
];

export default function FileUpload() {
  const [dragOver, setDragOver] = useState(false);
  const [file, setFile] = useState(null);
  const [jobId, setJobId] = useState(null);
  const [jobStatus, setJobStatus] = useState(null);
  const [results, setResults] = useState(null);
  const [uploadState, setUploadState] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) validateAndSetFile(dropped);
  }, []);

  const validateAndSetFile = (f) => {
    const ext = f.name.split('.').pop().toLowerCase();
    if (!['pdf', 'txt'].includes(ext)) {
      setErrorMsg('Only PDF and TXT files are supported.');
      return;
    }
    if (f.size > 10 * 1024 * 1024) {
      setErrorMsg('File must be smaller than 10MB.');
      return;
    }
    setFile(f);
    setErrorMsg('');
    setResults(null);
    setJobId(null);
    setJobStatus(null);
    setUploadState('idle');
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploadState('uploading');
    setErrorMsg('');
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await axios.post(`${API_URL}/api/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const id = res.data.jobId;
      setJobId(id);
      setUploadState('polling');
      pollJobStatus(id);
    } catch (err) {
      setErrorMsg(err.response?.data?.error || 'Upload failed. Is the backend running on :5000?');
      setUploadState('error');
    }
  };

  const pollJobStatus = (id) => {
    const interval = setInterval(async () => {
      try {
        const res = await axios.get(`${API_URL}/api/jobs/${id}`);
        const { status, progress } = res.data;
        setJobStatus({ status, progress });
        if (status === 'completed') {
          clearInterval(interval);
          setUploadState('done');
          const resultRes = await axios.get(`${API_URL}/api/results/${id}`);
          setResults(resultRes.data);
        } else if (status === 'failed') {
          clearInterval(interval);
          setUploadState('error');
          setErrorMsg('File processing failed. Please try another file.');
        }
      } catch {
        clearInterval(interval);
        setUploadState('error');
        setErrorMsg('Lost connection to backend.');
      }
    }, 1500);
  };

  const reset = () => {
    setFile(null); setJobId(null); setJobStatus(null);
    setResults(null); setErrorMsg('');
    setUploadState('idle');
  };

  const progress = uploadState === 'uploading' ? 15 : (jobStatus?.progress || 0);

  return (
    <section className="upload-section section" id="upload">
      {/* Background gradient */}
      <div className="upload-bg" />

      <div className="container">
        {/* Header */}
        <div className="upload-header">
          <div className="badge"><span>🔬</span> Live Demo</div>
          <h2 className="upload-title">
            Try the <span className="gradient-text">File Processor</span>
          </h2>
          <p className="upload-subtitle">
            Upload a TXT or PDF. Our distributed background workers will extract insights in real time — no waiting.
          </p>
          <div className="upload-feature-pills">
            {FEATURES.map((f) => (
              <div key={f.label} className="upload-feature-pill">
                <span>{f.icon}</span>
                <span>{f.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Main card */}
        <div className="upload-card-wrap">
          <div className="upload-card glass-card">
            <AnimatePresence mode="wait">
              {(uploadState === 'idle' || uploadState === 'error') && (
                <motion.div key="idle" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
                  {/* Drop zone */}
                  <motion.div
                    className={`drop-zone ${dragOver ? 'drop-zone-active' : ''} ${file ? 'drop-zone-filled' : ''}`}
                    onDrop={handleDrop}
                    onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                    onDragLeave={() => setDragOver(false)}
                    onClick={() => document.getElementById('file-input').click()}
                    animate={{ scale: dragOver ? 1.015 : 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    <input
                      id="file-input"
                      type="file"
                      accept=".pdf,.txt"
                      style={{ display: 'none' }}
                      onChange={(e) => validateAndSetFile(e.target.files[0])}
                    />
                    <div className="drop-icon-wrap">
                      <span className="drop-icon">{file ? '📄' : '☁️'}</span>
                      {!file && <div className="drop-icon-ring" />}
                    </div>
                    {file ? (
                      <div className="drop-file-info">
                        <strong className="drop-file-name">{file.name}</strong>
                        <span className="drop-file-size">{(file.size / 1024).toFixed(1)} KB · Ready to process</span>
                      </div>
                    ) : (
                      <>
                        <p className="drop-text">Drag &amp; drop your file here</p>
                        <p className="drop-subtext">or click to browse · <strong>PDF</strong> &amp; <strong>TXT</strong> · max 10MB</p>
                      </>
                    )}
                  </motion.div>

                  {errorMsg && (
                    <motion.div className="upload-error" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
                      ⚠ {errorMsg}
                    </motion.div>
                  )}

                  <div className="upload-actions">
                    {file && (
                      <button className="btn-secondary upload-clear-btn" onClick={reset}>
                        ✕ Clear
                      </button>
                    )}
                    <motion.button
                      className="btn-primary upload-submit-btn"
                      onClick={handleUpload}
                      disabled={!file}
                      whileHover={file ? { scale: 1.03 } : {}}
                      whileTap={file ? { scale: 0.97 } : {}}
                      id="upload-btn"
                      style={{ opacity: file ? 1 : 0.4, cursor: file ? 'pointer' : 'not-allowed' }}
                    >
                      ⚡ Process File
                    </motion.button>
                  </div>
                </motion.div>
              )}

              {(uploadState === 'uploading' || uploadState === 'polling') && (
                <motion.div key="processing" className="processing-view" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  {/* Animated rings */}
                  <div className="processing-rings">
                    <div className="processing-spinner" />
                    <div className="processing-ring-2" />
                    <div className="processing-icon">🧠</div>
                  </div>

                  <div className="processing-info">
                    <p className="processing-label">
                      {uploadState === 'uploading' ? 'Uploading file to server...' : `Analyzing content · ${progress}% complete`}
                    </p>
                    <div className="progress-track">
                      <motion.div
                        className="progress-fill"
                        initial={{ width: '0%' }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                      />
                    </div>
                    <div className="processing-meta">
                      <span className="processing-status-badge">
                        <span className="processing-status-dot" />
                        {jobStatus?.status || 'uploading'}
                      </span>
                      {jobId && <span className="processing-job-id">Job · {jobId.slice(0, 8)}…</span>}
                    </div>
                  </div>

                  <div className="processing-steps">
                    {['Extracting text', 'Counting words', 'Detecting paragraphs', 'Finding keywords'].map((step, i) => {
                      const stepProgress = [20, 60, 80, 95];
                      const done = progress >= stepProgress[i];
                      const active = progress >= (stepProgress[i - 1] || 0) && !done;
                      return (
                        <div key={step} className={`processing-step ${done ? 'done' : active ? 'active' : ''}`}>
                          <span className="ps-check">{done ? '✓' : active ? '◎' : '○'}</span>
                          <span>{step}</span>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {uploadState === 'done' && results && (
                <motion.div key="results" className="results-view" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                  <div className="results-header">
                    <motion.div
                      className="results-success-icon"
                      initial={{ scale: 0, rotate: -20 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', damping: 12, delay: 0.1 }}
                    >✅</motion.div>
                    <div>
                      <h3 className="results-title">Processing Complete!</h3>
                      <p className="results-subtitle">Your file was analyzed by {jobId ? `job ${jobId.slice(0,8)}…` : 'a background worker'}</p>
                    </div>
                  </div>

                  <div className="results-stats-grid">
                    {[
                      { label: 'Words', value: results.wordCount?.toLocaleString(), color: 'var(--accent-primary)', icon: '📝' },
                      { label: 'Paragraphs', value: results.paragraphCount, color: 'var(--accent-cyan)', icon: '¶' },
                      { label: 'Keywords', value: results.topKeywords?.length, color: 'var(--accent-pink)', icon: '🔑' },
                    ].map((stat) => (
                      <motion.div
                        key={stat.label}
                        className="result-stat-card"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        style={{ borderColor: `${stat.color}25` }}
                      >
                        <span className="result-stat-icon">{stat.icon}</span>
                        <span className="result-stat-val" style={{ color: stat.color }}>{stat.value}</span>
                        <span className="result-stat-label">{stat.label}</span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="keywords-box">
                    <p className="keywords-heading">
                      <span>🏷</span> Top Keywords
                    </p>
                    <div className="keywords-grid">
                      {results.topKeywords?.map((kw, i) => (
                        <motion.span
                          key={kw}
                          className="keyword-chip"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.04, type: 'spring', damping: 15 }}
                        >
                          {kw}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  <button className="btn-secondary" onClick={reset} style={{ alignSelf: 'center', marginTop: 8 }}>
                    ↩ Process Another File
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Side info panel */}
          <div className="upload-info-panel">
            <h4 className="info-panel-title">How it works</h4>
            {[
              { step: '01', title: 'Upload', desc: 'Securely upload your PDF or TXT file to our server.' },
              { step: '02', title: 'Queue', desc: 'A job is created and pushed to the Redis-backed Bull queue.' },
              { step: '03', title: 'Worker', desc: 'A background worker picks up the job and processes your file.' },
              { step: '04', title: 'Results', desc: 'Extracted insights are stored and returned to you in real time.' },
            ].map((item, i) => (
              <div key={item.step} className="info-step">
                <div className="info-step-num">{item.step}</div>
                <div>
                  <p className="info-step-title">{item.title}</p>
                  <p className="info-step-desc">{item.desc}</p>
                </div>
              </div>
            ))}
            <div className="info-tech-stack">
              <p className="info-tech-label">Powered by</p>
              <div className="info-tech-chips">
                {['Node.js', 'Bull Queue', 'Redis', 'SQLite'].map((t) => (
                  <span key={t} className="info-tech-chip">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .upload-section { background: var(--bg-secondary); position: relative; overflow: hidden; }
        .upload-bg {
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse 70% 50% at 50% 100%, rgba(34,211,238,0.04) 0%, transparent 100%);
          pointer-events: none;
        }
        .upload-header {
          text-align: center;
          margin-bottom: 64px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 18px;
        }
        .upload-title { font-size: clamp(2rem, 4.5vw, 3.2rem); color: var(--text-primary); letter-spacing: -0.03em; }
        .upload-subtitle { color: var(--text-secondary); font-size: 1.02rem; max-width: 500px; line-height: 1.7; }
        .upload-feature-pills { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; }
        .upload-feature-pill {
          display: flex; align-items: center; gap: 6px;
          padding: 5px 14px;
          background: rgba(255,255,255,0.04);
          border: 1px solid var(--border);
          border-radius: 50px;
          font-size: 0.78rem;
          color: var(--text-secondary);
          font-weight: 500;
        }
        .upload-card-wrap {
          display: grid;
          grid-template-columns: 1fr 300px;
          gap: 28px;
          align-items: start;
          max-width: 960px;
          margin: 0 auto;
        }
        .upload-card { padding: 40px; min-height: 320px; }
        /* Drop zone */
        .drop-zone {
          border: 2px dashed rgba(255,255,255,0.09);
          border-radius: 18px;
          padding: 52px 28px;
          text-align: center;
          cursor: pointer;
          transition: border-color 0.3s, background 0.3s;
          margin-bottom: 24px;
          position: relative;
          overflow: hidden;
        }
        .drop-zone:hover { background: rgba(124,111,255,0.04); border-color: rgba(124,111,255,0.25); }
        .drop-zone-active { background: rgba(124,111,255,0.07) !important; border-color: rgba(124,111,255,0.5) !important; }
        .drop-zone-filled { border-style: solid; border-color: rgba(74,222,128,0.4); background: rgba(74,222,128,0.04); }
        .drop-icon-wrap { position: relative; display: inline-block; margin-bottom: 14px; }
        .drop-icon { font-size: 3.2rem; display: block; }
        .drop-icon-ring {
          position: absolute;
          inset: -8px;
          border: 1px solid rgba(124,111,255,0.2);
          border-radius: 50%;
          animation: spin 8s linear infinite;
        }
        .drop-text { color: var(--text-primary); font-size: 1.05rem; font-weight: 600; margin-bottom: 6px; }
        .drop-subtext { color: var(--text-muted); font-size: 0.85rem; }
        .drop-file-info { display: flex; flex-direction: column; gap: 6px; align-items: center; }
        .drop-file-name { color: var(--accent-green); font-size: 1rem; font-weight: 600; word-break: break-all; }
        .drop-file-size { color: var(--text-muted); font-size: 0.82rem; }
        .upload-error {
          background: rgba(239,68,68,0.07);
          border: 1px solid rgba(239,68,68,0.25);
          border-radius: 12px;
          padding: 12px 16px;
          color: #f87171;
          font-size: 0.85rem;
          margin-bottom: 18px;
        }
        .upload-actions { display: flex; justify-content: flex-end; gap: 12px; align-items: center; }
        .upload-clear-btn { padding: 12px 20px; font-size: 0.88rem; }
        .upload-submit-btn { padding: 13px 32px; font-size: 0.95rem; }
        /* Processing */
        .processing-view { display: flex; flex-direction: column; align-items: center; gap: 28px; padding: 12px 0; }
        .processing-rings { position: relative; width: 72px; height: 72px; display: flex; align-items: center; justify-content: center; }
        .processing-spinner {
          position: absolute; inset: 0;
          border: 2.5px solid rgba(124,111,255,0.15);
          border-top-color: var(--accent-primary);
          border-radius: 50%;
          animation: spin 0.9s linear infinite;
        }
        .processing-ring-2 {
          position: absolute; inset: 8px;
          border: 2px solid rgba(34,211,238,0.1);
          border-bottom-color: var(--accent-cyan);
          border-radius: 50%;
          animation: spin 1.5s linear infinite reverse;
        }
        .processing-icon { font-size: 1.5rem; }
        .processing-info { width: 100%; display: flex; flex-direction: column; gap: 12px; }
        .processing-label { text-align: center; color: var(--text-secondary); font-size: 0.9rem; font-weight: 500; }
        .progress-track { width: 100%; height: 5px; background: rgba(255,255,255,0.05); border-radius: 3px; overflow: hidden; }
        .progress-fill { height: 100%; background: linear-gradient(90deg, var(--accent-primary), var(--accent-cyan)); border-radius: 3px; }
        .processing-meta { display: flex; align-items: center; justify-content: center; gap: 16px; }
        .processing-status-badge {
          display: flex; align-items: center; gap: 6px;
          padding: 4px 12px;
          background: rgba(255,255,255,0.04);
          border: 1px solid var(--border);
          border-radius: 50px;
          font-size: 0.78rem;
          color: var(--text-muted);
        }
        .processing-status-dot {
          width: 5px; height: 5px;
          border-radius: 50%;
          background: var(--accent-primary);
          animation: pulse-glow 1.2s ease-in-out infinite;
        }
        .processing-job-id { font-size: 0.72rem; color: var(--text-muted); font-family: 'Space Grotesk', monospace; }
        .processing-steps { display: flex; flex-direction: column; gap: 8px; width: 100%; }
        .processing-step {
          display: flex; align-items: center; gap: 10px;
          font-size: 0.83rem;
          color: var(--text-muted);
          padding: 8px 14px;
          border-radius: 8px;
          transition: all 0.3s;
        }
        .processing-step.done { color: var(--accent-green); background: rgba(74,222,128,0.06); }
        .processing-step.active { color: var(--text-primary); background: rgba(124,111,255,0.08); }
        .ps-check { width: 18px; text-align: center; font-size: 0.8rem; font-weight: 700; }
        /* Results */
        .results-view { display: flex; flex-direction: column; gap: 24px; }
        .results-header { display: flex; align-items: center; gap: 16px; }
        .results-success-icon { font-size: 2.8rem; }
        .results-title { font-family: 'Syne', sans-serif; font-size: 1.5rem; color: var(--text-primary); font-weight: 800; }
        .results-subtitle { color: var(--text-muted); font-size: 0.8rem; margin-top: 2px; }
        .results-stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
        .result-stat-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid;
          border-radius: 14px;
          padding: 18px 12px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          text-align: center;
        }
        .result-stat-icon { font-size: 1.2rem; margin-bottom: 2px; }
        .result-stat-val { font-family: 'Syne', sans-serif; font-size: 1.9rem; font-weight: 900; line-height: 1; }
        .result-stat-label { font-size: 0.72rem; color: var(--text-muted); font-weight: 500; text-transform: uppercase; letter-spacing: 0.05em; }
        .keywords-box { background: rgba(255,255,255,0.02); border: 1px solid var(--border); border-radius: 14px; padding: 18px 20px; }
        .keywords-heading { font-size: 0.8rem; font-weight: 700; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.07em; margin-bottom: 12px; display: flex; align-items: center; gap: 7px; }
        .keywords-grid { display: flex; flex-wrap: wrap; gap: 7px; }
        .keyword-chip {
          padding: 5px 13px;
          background: rgba(124,111,255,0.1);
          border: 1px solid rgba(124,111,255,0.22);
          border-radius: 50px;
          color: var(--accent-secondary);
          font-size: 0.82rem;
          font-weight: 500;
          cursor: default;
          transition: background 0.2s;
        }
        .keyword-chip:hover { background: rgba(124,111,255,0.18); }
        /* Info panel */
        .upload-info-panel {
          background: rgba(255,255,255,0.025);
          border: 1px solid var(--border);
          border-radius: 22px;
          padding: 32px 24px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .info-panel-title { font-family: 'Syne', sans-serif; font-size: 1rem; font-weight: 800; color: var(--text-primary); margin-bottom: 4px; }
        .info-step { display: flex; gap: 14px; align-items: flex-start; }
        .info-step-num {
          font-family: 'Syne', sans-serif;
          font-size: 0.7rem;
          font-weight: 900;
          color: var(--accent-primary);
          background: rgba(124,111,255,0.1);
          border: 1px solid rgba(124,111,255,0.2);
          border-radius: 6px;
          padding: 2px 7px;
          flex-shrink: 0;
          letter-spacing: 0.05em;
        }
        .info-step-title { font-size: 0.875rem; font-weight: 700; color: var(--text-primary); margin-bottom: 2px; }
        .info-step-desc { font-size: 0.78rem; color: var(--text-muted); line-height: 1.5; }
        .info-tech-stack { margin-top: 8px; padding-top: 18px; border-top: 1px solid var(--border); }
        .info-tech-label { font-size: 0.72rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 10px; }
        .info-tech-chips { display: flex; flex-wrap: wrap; gap: 6px; }
        .info-tech-chip {
          padding: 3px 10px;
          background: rgba(255,255,255,0.04);
          border: 1px solid var(--border);
          border-radius: 6px;
          font-size: 0.75rem;
          color: var(--text-secondary);
          font-family: 'Space Grotesk', monospace;
        }
        @media (max-width: 900px) {
          .upload-card-wrap { grid-template-columns: 1fr; }
          .upload-info-panel { display: none; }
        }
        @media (max-width: 480px) {
          .upload-card { padding: 24px 16px; }
          .results-stats-grid { grid-template-columns: repeat(3, 1fr); }
        }
      `}</style>
    </section>
  );
}

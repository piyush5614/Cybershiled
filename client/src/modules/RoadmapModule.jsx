import React from 'react';
import { CalendarRange, CheckCircle2, Circle, ArrowRight } from 'lucide-react';
import { api } from '../api/client.js';

const NIST_COLORS = {
  Govern: { bg: '#dbeafe', color: '#1d4ed8' },
  Identify: { bg: '#ede9fe', color: '#6d28d9' },
  Protect: { bg: '#d1fae5', color: '#047857' },
  Detect: { bg: '#fef3c7', color: '#b45309' },
  Respond: { bg: '#ffe4e6', color: '#be123c' },
  Recover: { bg: '#ccfbf1', color: '#0f766e' },
};

export default function RoadmapModule({ workspace, onWorkspaceUpdate, onNext }) {
  const roadmap = workspace.roadmap || [];
  const completedCount = roadmap.filter((r) => r.completed).length;
  const pct = roadmap.length ? Math.round((completedCount / roadmap.length) * 100) : 0;

  async function handleToggle(id) {
    const updated = await api.toggleRoadmap(id);
    onWorkspaceUpdate(updated);
  }

  return (
    <div className="animate-fade-up" style={{ display: 'grid', gap: 20 }}>
      <div
        className="bento-tile tile-sky"
        style={{
          padding: '22px 26px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <div>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#1d4ed8', letterSpacing: '0.06em' }}>
            NIST CSF 2.0 ALIGNED • PRACTICAL 6-MONTH PLAN
          </div>
          <h2 style={{ fontSize: '1.4rem', margin: '4px 0 6px', display: 'flex', alignItems: 'center', gap: 10 }}>
            <CalendarRange size={21} color="#2563eb" /> Step-by-Step Security Roadmap
          </h2>
          <p style={{ fontSize: '0.88rem', color: '#334155', margin: 0 }}>
            Follows Govern, Identify, Protect, Detect, Respond, and Recover at an SME pace. Cost
            bands are team assumptions—replace with real quotes when ready.
          </p>
        </div>

        <div style={{ minWidth: 210 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: 6 }}>
            <span style={{ color: '#475569', fontWeight: 600 }}>Roadmap Progress</span>
            <strong className="mono" style={{ color: '#047857' }}>
              {completedCount}/{roadmap.length} ({pct}%)
            </strong>
          </div>
          <div style={{ height: 8, borderRadius: 999, background: 'rgba(255,255,255,0.75)', overflow: 'hidden' }}>
            <div
              style={{
                width: `${pct}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #3b82f6, #10b981)',
                transition: 'width 0.3s ease',
              }}
            />
          </div>
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: 16,
        }}
      >
        {roadmap.map((step) => (
          <div
            key={step.id}
            className="liquid-glass liquid-glass-interactive"
            style={{
              padding: 22,
              background: step.completed
                ? 'linear-gradient(155deg, rgba(217,247,234,0.82), rgba(255,255,255,0.75))'
                : undefined,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 14,
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 10,
                  marginBottom: 10,
                }}
              >
                <span
                  className="mono"
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    padding: '4px 11px',
                    borderRadius: 999,
                    background: '#dbeafe',
                    color: '#1d4ed8',
                  }}
                >
                  {step.phase}
                </span>
                <button
                  type="button"
                  onClick={() => handleToggle(step.id)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    background: 'transparent',
                    border: 'none',
                    color: step.completed ? '#059669' : '#64748b',
                    cursor: 'pointer',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                  }}
                >
                  {step.completed ? <CheckCircle2 size={18} /> : <Circle size={18} />}
                  {step.completed ? 'Done' : 'Mark Done'}
                </button>
              </div>

              <h3 style={{ fontSize: '1.1rem', marginBottom: 10 }}>{step.title}</h3>

              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
                {step.nist.map((fn) => {
                  const badge = NIST_COLORS[fn] || { bg: '#dbeafe', color: '#1d4ed8' };
                  return (
                    <span
                      key={fn}
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        padding: '2px 9px',
                        borderRadius: 999,
                        background: badge.bg,
                        color: badge.color,
                      }}
                    >
                      {fn}
                    </span>
                  );
                })}
              </div>

              <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 6, color: '#334155', fontSize: '0.86rem' }}>
                {step.actions.map((act) => (
                  <li key={act}>{act}</li>
                ))}
              </ul>
            </div>

            <div
              style={{
                paddingTop: 10,
                borderTop: '1px solid rgba(148,163,184,0.22)',
                fontSize: '0.78rem',
                color: '#475569',
              }}
            >
              Estimated cost band: <strong style={{ color: '#0f172a' }}>{step.costBand}</strong>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button type="button" className="btn-glass-coral" onClick={onNext}>
          Try Staff Phishing Checker <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import {
  Zap,
  ArrowRight,
  Search,
  DownloadCloud,
  ShieldPlus,
  X,
  HelpCircle,
  Info,
} from 'lucide-react';
import { formatControlLabel, formatINR } from '../utils/formatters.js';

export default function RiskDashboardModule({ workspace, metrics, onNext }) {
  const [selectedCell, setSelectedCell] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [modalThreat, setModalThreat] = useState(null);

  const { summary, threats, top5Fixes } = metrics;
  const companyName = workspace.onboarding?.companyName || 'Your Business';

  const filteredThreats = threats.filter((t) => {
    const matchesCell =
      !selectedCell || (t.likelihood === selectedCell.l && t.impact === selectedCell.i);
    const matchesSearch =
      !searchQuery.trim() ||
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCell && matchesSearch;
  });

  return (
    <div className="animate-fade-up" style={{ display: 'grid', gap: 26 }}>
      {/* Top Header + Live Counters */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <div>
          <h2 style={{ fontSize: '2rem', fontWeight: 700, color: '#1E293B', marginBottom: 4 }}>
            Risk Intelligence Map
          </h2>
          <p style={{ color: '#64748b', margin: 0, fontSize: '0.98rem' }}>
            Interactive likelihood vs impact analysis for{' '}
            <strong style={{ color: '#1E293B' }}>{companyName}</strong>.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <StatCounter label="Assets Tracked" value={workspace.assets.length} color="#1E293B" />
          <div style={{ width: 1, height: 34, background: '#e2e8f0' }} />
          <StatCounter label="Active Threats" value={threats.length} color="#e11d48" />
          <div style={{ width: 1, height: 34, background: '#e2e8f0' }} />
          <StatCounter label="Fixes Ready" value={metrics.rankedFixes.length} color="#A67C52" />
        </div>
      </div>

      {/* Main 5-Column Grid: 5x5 Heat Map (3) + Immediate Actions & Teal Pro Tip (2) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
          gap: 24,
          alignItems: 'start',
        }}
      >
        {/* Left: 5x5 Risk Heat Map */}
        <div
          style={{
            gridColumn: 'span 1',
            background: '#ffffff',
            padding: '28px 30px',
            borderRadius: '2.5rem',
            border: '1px solid #f1f5f9',
            boxShadow: '0 24px 50px -15px rgba(166,124,82,0.08)',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 10,
              marginBottom: 20,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span
                style={{
                  padding: '4px 10px',
                  borderRadius: 999,
                  background: '#fffbeb',
                  border: '1px solid #fef3c7',
                  color: '#b45309',
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                }}
              >
                Interactive View
              </span>
              <h3 style={{ fontSize: '1.18rem', fontWeight: 700 }}>5×5 Risk Heat Map</h3>
            </div>
            {selectedCell ? (
              <button
                type="button"
                className="btn-glass-secondary"
                style={{ padding: '5px 12px', fontSize: '0.76rem' }}
                onClick={() => setSelectedCell(null)}
              >
                Clear Filter
              </button>
            ) : (
              <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Impact ↑ • Likelihood →
              </span>
            )}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8 }}>
            {[5, 4, 3, 2, 1].map((iRow) =>
              [1, 2, 3, 4, 5].map((lCol) => {
                const inherent = iRow * lCol;
                const cellThreats = threats.filter(
                  (t) => t.impact === iRow && t.likelihood === lCol
                );
                const isSelected =
                  selectedCell && selectedCell.i === iRow && selectedCell.l === lCol;

                return (
                  <button
                    key={`${iRow}-${lCol}`}
                    type="button"
                    onClick={() =>
                      setSelectedCell(isSelected ? null : { i: iRow, l: lCol })
                    }
                    style={{
                      height: 64,
                      borderRadius: 14,
                      border: isSelected ? '2px solid #1E293B' : '1px solid rgba(255,255,255,0.8)',
                      background: heatBg(inherent),
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: 4,
                      transition: 'transform 0.2s ease',
                    }}
                  >
                    {cellThreats.length > 0 ? (
                      <span
                        style={{
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          padding: '3px 7px',
                          borderRadius: 999,
                          background: '#ffffff',
                          color: '#1E293B',
                          boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
                          maxWidth: '100%',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {cellThreats[0].title.split(' ')[0]}
                        {cellThreats.length > 1 ? ` +${cellThreats.length - 1}` : ''}
                      </span>
                    ) : (
                      <span className="mono" style={{ fontSize: '0.7rem', color: '#64748b', opacity: 0.7 }}>
                        {inherent}
                      </span>
                    )}
                  </button>
                );
              })
            )}
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginTop: 14,
              fontSize: '0.7rem',
              fontWeight: 700,
              color: '#94a3b8',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
            }}
          >
            <span>Low</span>
            <span>Moderate</span>
            <span>Critical</span>
          </div>
        </div>

        {/* Right: Immediate Actions + Teal Pro Tip Card */}
        <div style={{ display: 'grid', gap: 18 }}>
          <div
            style={{
              background: '#ffffff',
              padding: 24,
              borderRadius: '2rem',
              border: '1px solid #f1f5f9',
              boxShadow: '0 10px 30px -10px rgba(0,0,0,0.04)',
            }}
          >
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <Zap size={17} color="#A67C52" /> Immediate Actions
            </h3>
            <div style={{ display: 'grid', gap: 10 }}>
              {top5Fixes.slice(0, 2).map((fix) => (
                <div
                  key={fix.id}
                  onClick={onNext}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '12px 14px',
                    borderRadius: 16,
                    background: '#FDFCF8',
                    border: '1px solid #f1f5f9',
                    cursor: 'pointer',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.88rem', color: '#1E293B' }}>
                      {fix.title}
                    </div>
                    <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
                      Saves {formatINR(fix.annualLossReductionInr, { compact: true })}/yr
                    </div>
                  </div>
                  <ArrowRight size={18} color="#A67C52" />
                </div>
              ))}
            </div>
          </div>

          {/* Teal Pro Tip Card */}
          <div
            style={{
              background: '#5B8DB3',
              padding: 26,
              borderRadius: '2rem',
              color: '#ffffff',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 18px 40px -12px rgba(91,141,179,0.45)',
            }}
          >
            <ShieldPlus
              size={110}
              style={{ position: 'absolute', right: -16, bottom: -18, opacity: 0.14 }}
            />
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div className="font-cursive" style={{ fontSize: '1.9rem', marginBottom: 4 }}>
                Pro tip!
              </div>
              <p style={{ fontSize: '0.88rem', lineHeight: 1.55, margin: '0 0 16px', opacity: 0.95 }}>
                Your current score is <strong className="mono">{summary.scoreBefore}/100</strong>.
                Completing your selected fixes lifts your score to{' '}
                <strong className="mono">{summary.scoreAfter}/100</strong>.
              </p>
              <button
                type="button"
                onClick={onNext}
                style={{
                  background: '#ffffff',
                  color: '#5B8DB3',
                  fontWeight: 700,
                  padding: '9px 18px',
                  borderRadius: 12,
                  border: 'none',
                  fontSize: '0.84rem',
                  cursor: 'pointer',
                }}
              >
                Open Fix Planner
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Searchable Threat Register */}
      <section
        style={{
          background: '#ffffff',
          borderRadius: '2.5rem',
          border: '1px solid #f1f5f9',
          boxShadow: '0 20px 50px -15px rgba(0,0,0,0.05)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            padding: '22px 26px',
            borderBottom: '1px solid #f1f5f9',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1E293B' }}>
              Threat Register
            </h3>
            <p style={{ fontSize: '0.82rem', color: '#94a3b8', margin: '2px 0 0' }}>
              Complete log of detected risks and estimated rupee impact.
            </p>
          </div>
          <div className="no-print" style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <Search size={15} color="#94a3b8" style={{ position: 'absolute', left: 12 }} />
              <input
                type="text"
                placeholder="Search threats..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="glass-input"
                style={{ paddingLeft: 34, width: 210 }}
              />
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              style={{
                padding: '10px 18px',
                borderRadius: 14,
                border: 'none',
                background: '#1E293B',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '0.84rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <DownloadCloud size={15} /> Export Report
            </button>
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.87rem' }}>
            <thead style={{ background: '#f8fafc', fontSize: '0.7rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
              <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
                <th style={{ padding: '14px 24px' }}>Threat Type</th>
                <th style={{ padding: '14px 16px' }}>L × I</th>
                <th style={{ padding: '14px 16px' }}>Control</th>
                <th style={{ padding: '14px 16px' }}>Est. Loss (INR)</th>
                <th style={{ padding: '14px 16px' }}>Severity</th>
                <th style={{ padding: '14px 24px', textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredThreats.map((t) => (
                <tr key={t.id} style={{ borderBottom: '1px solid #f8fafc' }}>
                  <td style={{ padding: '16px 24px' }}>
                    <div style={{ fontWeight: 700, color: '#1E293B' }}>{t.title}</div>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{t.category}</div>
                  </td>
                  <td style={{ padding: '16px' }} className="mono">
                    {t.likelihood} × {t.impact}
                  </td>
                  <td style={{ padding: '16px', color: '#475569' }}>
                    {formatControlLabel(t.controlEffectiveness)}
                  </td>
                  <td style={{ padding: '16px', fontWeight: 600 }} className="mono">
                    {formatINR(t.estimatedLossInr, { compact: true })}
                  </td>
                  <td style={{ padding: '16px' }}>
                    <span style={severityPill(t.severity)}>{t.severity}</span>
                  </td>
                  <td style={{ padding: '16px 24px', textAlign: 'right' }}>
                    <button
                      type="button"
                      onClick={() => setModalThreat(t)}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: '#A67C52',
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      Inspect
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* How This Score Works (Honesty Rule) */}
      <div
        style={{
          padding: '16px 20px',
          borderRadius: '1.5rem',
          background: '#EFEDF4',
          display: 'flex',
          gap: 12,
          alignItems: 'flex-start',
          fontSize: '0.82rem',
          color: '#334155',
        }}
      >
        <HelpCircle size={18} color="#7C5E8C" style={{ flexShrink: 0, marginTop: 2 }} />
        <div>
          <strong>How This Score Works:</strong> Inherent = Likelihood (1–5) × Impact (1–5).
          Residual = Inherent × (1 − Control: 0% None, 30% Partial, 70% Strong, 50% Vendor target).
          Score = <span className="mono">100 × (1 − Total Residual / (Risks × 25))</span>.
          Assumption-based decision model—not an industry standard or breach guarantee.
        </div>
      </div>

      {/* Risk Detail Modal */}
      {modalThreat && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 150,
            background: 'rgba(30, 41, 59, 0.55)',
            backdropFilter: 'blur(8px)',
            display: 'grid',
            placeItems: 'center',
            padding: 20,
          }}
        >
          <div
            style={{
              background: '#ffffff',
              width: '100%',
              maxWidth: 560,
              borderRadius: '2.5rem',
              overflow: 'hidden',
              boxShadow: '0 25px 60px rgba(0,0,0,0.2)',
            }}
          >
            <div style={{ background: '#e11d48', padding: '26px 28px', color: '#ffffff', position: 'relative' }}>
              <button
                type="button"
                onClick={() => setModalThreat(null)}
                style={{
                  position: 'absolute',
                  top: 20,
                  right: 20,
                  background: 'rgba(255,255,255,0.2)',
                  border: 'none',
                  borderRadius: '50%',
                  width: 32,
                  height: 32,
                  color: '#ffffff',
                  cursor: 'pointer',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <X size={16} />
              </button>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#ffffff' }}>
                {modalThreat.title}
              </h3>
              <p style={{ margin: '6px 0 0', fontSize: '0.88rem', opacity: 0.92 }}>
                {modalThreat.plainDescription}
              </p>
            </div>

            <div style={{ padding: 28, display: 'grid', gap: 18 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div style={{ padding: 16, borderRadius: 18, background: '#f8fafc' }}>
                  <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase' }}>
                    Est. Incident Loss
                  </div>
                  <div className="mono" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1E293B', marginTop: 4 }}>
                    {formatINR(modalThreat.estimatedLossInr, { compact: true })}
                  </div>
                </div>
                <div style={{ padding: 16, borderRadius: 18, background: '#f8fafc' }}>
                  <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase' }}>
                    Residual Risk
                  </div>
                  <div className="mono" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#A67C52', marginTop: 4 }}>
                    {modalThreat.residualBefore} → {modalThreat.residualAfter}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 10 }}>
                <button
                  type="button"
                  onClick={() => {
                    setModalThreat(null);
                    onNext();
                  }}
                  style={{
                    flex: 1,
                    padding: '13px 18px',
                    borderRadius: 14,
                    border: 'none',
                    background: '#A67C52',
                    color: '#ffffff',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  Open Fix Planner
                </button>
                <button
                  type="button"
                  onClick={() => setModalThreat(null)}
                  className="btn-glass-secondary"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCounter({ label, value, color }) {
  return (
    <div style={{ textAlign: 'right' }}>
      <div style={{ fontSize: '0.68rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
        {label}
      </div>
      <div className="mono" style={{ fontSize: '1.35rem', fontWeight: 700, color }}>
        {String(value).padStart(2, '0')}
      </div>
    </div>
  );
}

function heatBg(inherent) {
  if (inherent >= 16) return '#f43f5e';
  if (inherent >= 12) return '#fb923c';
  if (inherent >= 8) return '#fde68a';
  if (inherent >= 4) return '#d1fae5';
  return '#f8fafc';
}

function severityPill(sev) {
  const map = {
    Critical: { bg: '#ffe4e6', color: '#be123c' },
    High: { bg: '#ffedd5', color: '#c2410c' },
    Medium: { bg: '#fef3c7', color: '#b45309' },
    Low: { bg: '#d1fae5', color: '#047857' },
  };
  const s = map[sev] || map.Medium;
  return {
    padding: '3px 9px',
    borderRadius: 8,
    fontSize: '0.7rem',
    fontWeight: 800,
    textTransform: 'uppercase',
    background: s.bg,
    color: s.color,
  };
}

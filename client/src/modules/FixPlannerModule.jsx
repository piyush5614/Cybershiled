import React, { useState } from 'react';
import {
  Wrench,
  ArrowRight,
  CheckSquare,
  Square,
  IndianRupee,
  Info,
  TrendingUp,
} from 'lucide-react';
import { api } from '../api/client.js';
import { formatINR, formatPayback } from '../utils/formatters.js';

export default function FixPlannerModule({ metrics, onWorkspaceUpdate, onNext }) {
  const [showAll, setShowAll] = useState(false);
  const [busyId, setBusyId] = useState('');

  const { summary, top5Fixes, rankedFixes } = metrics;
  const visibleFixes = showAll ? rankedFixes : top5Fixes;

  async function handleToggle(fixId) {
    setBusyId(fixId);
    try {
      const updated = await api.toggleFix(fixId);
      onWorkspaceUpdate(updated);
    } finally {
      setBusyId('');
    }
  }

  async function handleCostUpdate(fixId, rawVal) {
    const cost = Math.max(500, Number(rawVal) || 500);
    setBusyId(fixId);
    try {
      const updated = await api.updateFixCost(fixId, cost);
      onWorkspaceUpdate(updated);
    } finally {
      setBusyId('');
    }
  }

  return (
    <div className="animate-fade-up" style={{ display: 'grid', gap: 20 }}>
      {/* ================= LIVE BEFORE / AFTER SCORE & PAYBACK SUMMARY ================= */}
      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: 14,
        }}
      >
        <div className="bento-tile tile-peach">
          <div style={{ fontSize: '0.74rem', fontWeight: 700, color: '#9a3412', letterSpacing: '0.05em' }}>
            LIVE BEFORE → AFTER
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 6 }}>
            <span className="mono" style={{ fontSize: '2rem', fontWeight: 700, color: '#c2410c' }}>
              {summary.scoreBefore}
            </span>
            <ArrowRight size={18} color="#475569" />
            <span className="mono" style={{ fontSize: '2.1rem', fontWeight: 700, color: '#047857' }}>
              {summary.scoreAfter}
            </span>
            <span style={{ color: '#475569', fontSize: '0.85rem' }}>/ 100</span>
          </div>
          <div style={{ fontSize: '0.78rem', color: '#7c2d12', marginTop: 4 }}>
            Residual: <span className="mono">{summary.totalResidualBefore}</span> →{' '}
            <strong className="mono">{summary.totalResidualAfter}</strong>
          </div>
        </div>

        <MetricTile
          tile="tile-sky"
          label="Selected Fix Budget"
          value={formatINR(summary.selectedFixCostInr)}
          sub="Editable with real vendor quotes"
          color="#1d4ed8"
        />

        <MetricTile
          tile="tile-mint"
          label="Expected Annual Loss Reduced"
          value={`${formatINR(summary.totalLossReductionInr, { compact: true })} / yr`}
          sub={`${formatINR(summary.totalExpectedLossBefore, { compact: true })} → ${formatINR(summary.totalExpectedLossAfter, { compact: true })}`}
          color="#047857"
        />

        <MetricTile
          tile="tile-cream"
          label="Estimated Payback Time"
          value={formatPayback(summary.combinedPaybackMonths)}
          sub="Fix cost ÷ annual loss reduction"
          color="#b45309"
        />
      </section>

      {/* ================= TOP 5 FIXES RANKED BY RISK REDUCED PER RUPEE ================= */}
      <section className="liquid-glass" style={{ padding: '24px 26px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: 12,
            marginBottom: 18,
          }}
        >
          <div>
            <h2 style={{ fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: 10 }}>
              <Wrench size={20} color="#2563eb" /> Top {Math.min(5, rankedFixes.length)} Fixes — Ranked by Risk Reduced per Rupee
            </h2>
            <p style={{ color: '#475569', fontSize: '0.87rem', margin: '4px 0 0' }}>
              Toggle fixes on/off to see your Security Score, expected annual loss, and payback update live.
            </p>
          </div>
          {rankedFixes.length > 5 && (
            <button
              type="button"
              className="btn-glass-secondary"
              style={{ padding: '7px 14px', fontSize: '0.82rem' }}
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? 'Show Top 5 Only' : `Show All (${rankedFixes.length}) Fixes`}
            </button>
          )}
        </div>

        <div style={{ display: 'grid', gap: 12 }}>
          {visibleFixes.map((fix, idx) => (
            <div
              key={fix.id}
              className="glass-subcard"
              style={{
                padding: '18px 20px',
                background: fix.selected ? 'rgba(255, 255, 255, 0.88)' : 'rgba(255, 255, 255, 0.45)',
                borderColor: fix.selected ? 'rgba(96, 165, 250, 0.65)' : 'rgba(255, 255, 255, 0.85)',
                display: 'grid',
                gap: 12,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: 14,
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', flex: 1, minWidth: 240 }}>
                  <button
                    type="button"
                    onClick={() => handleToggle(fix.id)}
                    disabled={busyId === fix.id}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: fix.selected ? '#059669' : '#94a3b8',
                      cursor: 'pointer',
                      padding: 2,
                      marginTop: 2,
                    }}
                    title={fix.selected ? 'Remove from fix plan' : 'Include in fix plan'}
                  >
                    {fix.selected ? <CheckSquare size={22} /> : <Square size={22} />}
                  </button>

                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <span
                        className="mono"
                        style={{
                          fontSize: '0.73rem',
                          fontWeight: 700,
                          padding: '2px 9px',
                          borderRadius: 999,
                          background: '#dbeafe',
                          color: '#1d4ed8',
                        }}
                      >
                        #{idx + 1} Priority
                      </span>
                      <strong style={{ fontSize: '1rem', color: '#0f172a' }}>{fix.title}</strong>
                      <span style={pillTag}>{fix.nistFunction}</span>
                      <span style={pillTag}>{fix.roadmapMonth}</span>
                    </div>
                    <p style={{ fontSize: '0.85rem', color: '#334155', margin: '6px 0 0' }}>
                      {fix.plainAction}
                    </p>
                    <div style={{ fontSize: '0.77rem', color: '#64748b', marginTop: 4 }}>
                      Addresses: <strong>{fix.threatTitle}</strong> • Effort: {fix.effort}
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))',
                    gap: 12,
                    minWidth: 320,
                    alignItems: 'center',
                  }}
                >
                  <label style={{ display: 'grid', gap: 3, fontSize: '0.73rem', color: '#475569', fontWeight: 600 }}>
                    <span>Est. Cost (₹)</span>
                    <div style={{ display: 'flex', alignItems: 'center', position: 'relative' }}>
                      <IndianRupee size={13} color="#64748b" style={{ position: 'absolute', left: 9 }} />
                      <input
                        type="number"
                        min={500}
                        step={1000}
                        defaultValue={fix.costInr}
                        onBlur={(e) => handleCostUpdate(fix.id, e.target.value)}
                        className="glass-input mono"
                        style={{ padding: '6px 8px 6px 24px', fontSize: '0.85rem' }}
                      />
                    </div>
                  </label>

                  <div>
                    <div style={{ fontSize: '0.73rem', color: '#64748b' }}>Risk / ₹10k</div>
                    <div className="mono" style={{ fontWeight: 700, color: '#1d4ed8', fontSize: '0.95rem' }}>
                      -{fix.riskReducedPer10k} pts
                    </div>
                    <div style={{ fontSize: '0.71rem', color: '#64748b' }}>
                      Total -{fix.riskReduced} pts
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: '0.73rem', color: '#64748b' }}>Loss Saved / Payback</div>
                    <div className="mono" style={{ fontWeight: 700, color: '#047857', fontSize: '0.92rem' }}>
                      {formatINR(fix.annualLossReductionInr, { compact: true })}/yr
                    </div>
                    <div className="mono" style={{ fontSize: '0.75rem', color: '#b45309', fontWeight: 600 }}>
                      {formatPayback(fix.paybackMonths)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 18,
            padding: '12px 16px',
            borderRadius: 14,
            background: 'rgba(255,255,255,0.65)',
            border: '1px solid rgba(148,163,184,0.22)',
            display: 'flex',
            gap: 10,
            fontSize: '0.81rem',
            color: '#475569',
          }}
        >
          <Info size={16} color="#2563eb" style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <strong style={{ color: '#0f172a' }}>How Cost vs Loss & Payback Work:</strong>{' '}
            Expected annual loss uses <span className="mono">(Likelihood × 10% annual chance) × Your Incident Loss Estimate × Remaining Exposure</span>.
            Payback = <span className="mono">Fix Cost ÷ Annual Loss Reduction</span>. Team cost
            defaults should be replaced with actual vendor quotes. IBM’s ₹25.5 crore average is a
            large-firm upper reference only, not a typical SME loss.
          </div>
        </div>
      </section>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button type="button" className="btn-glass-coral" onClick={onNext}>
          <TrendingUp size={16} /> View 6-Month NIST Roadmap <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}

function MetricTile({ tile, label, value, sub, color }) {
  return (
    <div className={`bento-tile ${tile}`}>
      <div style={{ fontSize: '0.75rem', color: '#475569', fontWeight: 600 }}>{label}</div>
      <div className="mono" style={{ fontSize: '1.35rem', fontWeight: 700, color, margin: '4px 0' }}>
        {value}
      </div>
      <div style={{ fontSize: '0.74rem', color: '#475569' }}>{sub}</div>
    </div>
  );
}

const pillTag = {
  fontSize: '0.72rem',
  padding: '2px 9px',
  borderRadius: 999,
  background: '#f1f5f9',
  color: '#334155',
  fontWeight: 600,
};

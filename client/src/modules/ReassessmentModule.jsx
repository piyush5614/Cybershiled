import React, { useState } from 'react';
import { TrendingUp, Printer, CheckCircle2, ShieldCheck, Info } from 'lucide-react';
import { api } from '../api/client.js';
import { formatINR, formatPayback } from '../utils/formatters.js';

export default function ReassessmentModule({ workspace, metrics, onWorkspaceUpdate }) {
  const [notes, setNotes] = useState(workspace.reassessment?.notes || '');
  const [savedMsg, setSavedMsg] = useState('');
  const { summary } = metrics;

  const scoreDelta = summary.scoreAfter - summary.scoreBefore;
  const roadmapDone = (workspace.roadmap || []).filter((r) => r.completed).length;

  async function handleSaveReview(e) {
    e.preventDefault();
    const updated = await api.saveReassessment(notes);
    onWorkspaceUpdate(updated);
    setSavedMsg('Re-assessment snapshot saved.');
    setTimeout(() => setSavedMsg(''), 2500);
  }

  return (
    <div className="animate-fade-up" style={{ display: 'grid', gap: 20 }}>
      <section className="liquid-glass" style={{ padding: '26px 28px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: 14,
            marginBottom: 22,
          }}
        >
          <div>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#047857', letterSpacing: '0.06em' }}>
              STEP 9 • RE-ASSESSMENT & BEFORE / AFTER SUMMARY
            </div>
            <h2 style={{ fontSize: '1.55rem', margin: '4px 0 6px', display: 'flex', alignItems: 'center', gap: 10 }}>
              <TrendingUp size={22} color="#059669" /> Your Security Progress Report
            </h2>
            <p style={{ fontSize: '0.9rem', color: '#475569', margin: 0 }}>
              Summary for <strong>{workspace.onboarding?.companyName}</strong>
              {workspace.isSampleData ? ' (Sample Demo Data)' : ''}
            </p>
          </div>
          <button
            type="button"
            className="btn-glass-secondary no-print"
            onClick={() => window.print()}
          >
            <Printer size={15} /> Print / Save Summary PDF
          </button>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: 16,
            marginBottom: 22,
          }}
        >
          <SummaryTile
            tile="tile-peach"
            title="Score Before Fixes"
            value={`${summary.scoreBefore} / 100`}
            sub={`Residual risk: ${summary.totalResidualBefore} / ${summary.maxPossibleRisk}`}
            color="#c2410c"
          />
          <SummaryTile
            tile="tile-mint"
            title="Score After Planned Fixes"
            value={`${summary.scoreAfter} / 100`}
            sub={`+${scoreDelta} points improvement`}
            color="#047857"
          />
          <SummaryTile
            tile="tile-sky"
            title="Planned Fix Investment"
            value={formatINR(summary.selectedFixCostInr)}
            sub={`Payback: ${formatPayback(summary.combinedPaybackMonths)}`}
            color="#1d4ed8"
          />
          <SummaryTile
            tile="tile-lavender"
            title="Annual Loss Reduced"
            value={`${formatINR(summary.totalLossReductionInr, { compact: true })} / yr`}
            sub={`Roadmap steps done: ${roadmapDone} / ${(workspace.roadmap || []).length}`}
            color="#6d28d9"
          />
        </div>

        <form onSubmit={handleSaveReview} className="no-print" style={{ display: 'grid', gap: 12 }}>
          <label style={{ display: 'grid', gap: 6, fontSize: '0.84rem', fontWeight: 600, color: '#334155' }}>
            <span>Owner Review Notes (e.g., quotes confirmed, Month 1 policy shared with staff)</span>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Write any next actions or vendor quotes for your Month 6 review..."
              className="glass-input"
            />
          </label>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <span style={{ fontSize: '0.82rem', color: '#047857', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              {savedMsg ? (
                <>
                  <CheckCircle2 size={15} /> {savedMsg}
                </>
              ) : workspace.reassessment?.lastReviewedAt ? (
                `Last saved: ${new Date(workspace.reassessment.lastReviewedAt).toLocaleString('en-IN')}`
              ) : (
                'Save a snapshot whenever you complete a roadmap milestone.'
              )}
            </span>
            <button type="submit" className="btn-glass-coral">
              <ShieldCheck size={16} /> Save Re-Assessment Snapshot
            </button>
          </div>
        </form>

        <div
          style={{
            marginTop: 20,
            padding: '12px 16px',
            borderRadius: 14,
            background: 'rgba(255,255,255,0.68)',
            border: '1px solid rgba(148,163,184,0.24)',
            display: 'flex',
            gap: 10,
            fontSize: '0.8rem',
            color: '#475569',
          }}
        >
          <Info size={16} color="#2563eb" style={{ flexShrink: 0, marginTop: 2 }} />
          <span>
            <strong style={{ color: '#0f172a' }}>Decision-Support Reminder:</strong> Scores and
            savings reflect CyberShield’s assumption-based scoring model and your rupee estimates—not
            a measured pilot result or a guarantee against breaches. For critical systems, pair this
            plan with a qualified security professional.
          </span>
        </div>
      </section>
    </div>
  );
}

function SummaryTile({ tile, title, value, sub, color }) {
  return (
    <div className={`bento-tile ${tile}`}>
      <div style={{ fontSize: '0.78rem', color: '#475569', fontWeight: 600 }}>{title}</div>
      <div className="mono" style={{ fontSize: '1.6rem', fontWeight: 700, color, margin: '6px 0' }}>
        {value}
      </div>
      <div style={{ fontSize: '0.78rem', color: '#334155' }}>{sub}</div>
    </div>
  );
}

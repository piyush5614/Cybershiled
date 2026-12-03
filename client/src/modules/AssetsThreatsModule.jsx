import React, { useState } from 'react';
import {
  Laptop,
  Plus,
  Trash2,
  ShieldAlert,
  ArrowRight,
  Sparkles,
  IndianRupee,
} from 'lucide-react';
import { api } from '../api/client.js';
import { formatINR } from '../utils/formatters.js';

const PRESET_THREATS = [
  {
    title: 'Stolen or reused staff passwords',
    category: 'Identity & Access',
    plainDescription: 'Staff reuse the same password across personal sites and company tools.',
    likelihood: 4,
    impact: 4,
    controlEffectiveness: 0,
    estimatedLossInr: 250000,
    fixTitle: 'Deploy team password manager & enforce unique logins',
    fixCostInr: 9000,
  },
  {
    title: 'Fake vendor / UPI invoice scam',
    category: 'Financial Fraud',
    plainDescription: 'Attackers impersonate a supplier and ask finance to pay an altered bank/UPI ID.',
    likelihood: 3,
    impact: 5,
    controlEffectiveness: 0,
    estimatedLossInr: 500000,
    fixTitle: 'Require voice-callback verification for bank/UPI changes',
    fixCostInr: 3000,
  },
  {
    title: 'Lost or stolen unencrypted laptop',
    category: 'Device Security',
    plainDescription: 'A travel laptop goes missing without full-disk encryption or remote wipe.',
    likelihood: 2,
    impact: 4,
    controlEffectiveness: 0.3,
    estimatedLossInr: 220000,
    fixTitle: 'Turn on BitLocker / FileVault encryption & screen auto-lock',
    fixCostInr: 5000,
  },
];

const TILE_ROTATION = ['tile-sky', 'tile-lavender', 'tile-mint', 'tile-peach', 'tile-cream'];

export default function AssetsThreatsModule({
  workspace,
  metrics,
  onWorkspaceUpdate,
  onNext,
}) {
  const [assetForm, setAssetForm] = useState({
    name: '',
    category: 'Cloud & Web',
    criticality: 'High',
    notes: '',
  });
  const [threatForm, setThreatForm] = useState({
    title: '',
    category: 'Phishing & Identity',
    plainDescription: '',
    assetId: workspace.assets[0]?.id || '',
    likelihood: 3,
    impact: 4,
    controlEffectiveness: 0,
    estimatedLossInr: 300000,
  });
  const [busyId, setBusyId] = useState('');
  const [error, setError] = useState('');

  async function handleAddAsset(e) {
    e.preventDefault();
    if (!assetForm.name.trim()) return;
    setBusyId('add-asset');
    setError('');
    try {
      const updated = await api.addAsset(assetForm);
      onWorkspaceUpdate(updated);
      setAssetForm({ name: '', category: 'Cloud & Web', criticality: 'High', notes: '' });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId('');
    }
  }

  async function handleDeleteAsset(id) {
    setBusyId(id);
    try {
      const updated = await api.deleteAsset(id);
      onWorkspaceUpdate(updated);
    } finally {
      setBusyId('');
    }
  }

  async function handleAddThreat(e) {
    e.preventDefault();
    if (!threatForm.title.trim()) return;
    setBusyId('add-threat');
    setError('');
    try {
      const updated = await api.addThreat(threatForm);
      onWorkspaceUpdate(updated);
      setThreatForm({ ...threatForm, title: '', plainDescription: '' });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId('');
    }
  }

  async function handleAddPreset(preset) {
    setBusyId(preset.title);
    try {
      const updated = await api.addThreat({
        ...preset,
        assetId: workspace.assets[0]?.id || null,
      });
      onWorkspaceUpdate(updated);
    } finally {
      setBusyId('');
    }
  }

  async function handleUpdateThreat(id, patch) {
    setBusyId(id);
    try {
      const updated = await api.updateThreat(id, patch);
      onWorkspaceUpdate(updated);
    } finally {
      setBusyId('');
    }
  }

  async function handleDeleteThreat(id) {
    setBusyId(id);
    try {
      const updated = await api.deleteThreat(id);
      onWorkspaceUpdate(updated);
    } finally {
      setBusyId('');
    }
  }

  return (
    <div className="animate-fade-up" style={{ display: 'grid', gap: 22 }}>
      {error && (
        <div
          style={{
            padding: '12px 16px',
            borderRadius: 14,
            background: '#ffe4e6',
            border: '1px solid #fecdd3',
            color: '#9f1239',
          }}
        >
          {error}
        </div>
      )}

      {/* ================= SECTION 1: BUSINESS ASSETS (PASTEL BENTO TILES) ================= */}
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
              <Laptop size={20} color="#2563eb" /> 1. Your Key Business Assets
            </h2>
            <p style={{ color: '#475569', fontSize: '0.88rem', margin: '4px 0 0' }}>
              Everything your business relies on daily—websites, laptops, email, and customer databases.
            </p>
          </div>
          <span className="mono" style={pillBadge('#dbeafe', '#1d4ed8')}>
            {workspace.assets.length} Assets Listed
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
            gap: 12,
            marginBottom: 18,
          }}
        >
          {workspace.assets.map((asset, idx) => (
            <div
              key={asset.id}
              className={`bento-tile ${TILE_ROTATION[idx % TILE_ROTATION.length]}`}
              style={{
                padding: '15px 16px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 8,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                <span style={{ fontWeight: 700, fontSize: '0.94rem', color: '#0f172a' }}>
                  {asset.name}
                </span>
                <button
                  type="button"
                  title="Remove asset"
                  onClick={() => handleDeleteAsset(asset.id)}
                  disabled={busyId === asset.id}
                  style={iconDangerBtn}
                >
                  <Trash2 size={14} />
                </button>
              </div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                <span style={tagWhite}>{asset.category}</span>
                <span
                  style={{
                    ...tagWhite,
                    color: asset.criticality === 'Critical' ? '#be123c' : '#b45309',
                    fontWeight: 700,
                  }}
                >
                  {asset.criticality}
                </span>
              </div>
              {asset.notes && (
                <div style={{ fontSize: '0.78rem', color: '#334155' }}>{asset.notes}</div>
              )}
            </div>
          ))}
        </div>

        <form
          onSubmit={handleAddAsset}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
            gap: 10,
            padding: 14,
            borderRadius: 18,
            background: 'rgba(255,255,255,0.48)',
            border: '1px dashed rgba(148,163,184,0.45)',
          }}
        >
          <input
            type="text"
            placeholder="Add asset (e.g. Tally Billing PC)"
            value={assetForm.name}
            onChange={(e) => setAssetForm({ ...assetForm, name: e.target.value })}
            className="glass-input"
            required
          />
          <select
            value={assetForm.category}
            onChange={(e) => setAssetForm({ ...assetForm, category: e.target.value })}
            className="glass-input"
          >
            <option value="Cloud & Web">Cloud & Web</option>
            <option value="Identity & Email">Identity & Email</option>
            <option value="Devices">Devices</option>
            <option value="Data">Data</option>
            <option value="Vendors & SaaS">Vendors & SaaS</option>
          </select>
          <select
            value={assetForm.criticality}
            onChange={(e) => setAssetForm({ ...assetForm, criticality: e.target.value })}
            className="glass-input"
          >
            <option value="Critical">Critical Impact</option>
            <option value="High">High Impact</option>
            <option value="Medium">Medium Impact</option>
            <option value="Low">Low Impact</option>
          </select>
          <button type="submit" className="btn-glass-secondary" disabled={busyId === 'add-asset'}>
            <Plus size={16} /> Add Asset
          </button>
        </form>
      </section>

      {/* ================= SECTION 2: THREATS & CONTROLS ================= */}
      <section className="liquid-glass" style={{ padding: '24px 26px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: 12,
            marginBottom: 14,
          }}
        >
          <div>
            <h2 style={{ fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: 10 }}>
              <ShieldAlert size={20} color="#d97706" /> 2. Pick Threats & Current Protection
            </h2>
            <p style={{ color: '#475569', fontSize: '0.88rem', margin: '4px 0 0' }}>
              Adjust Likelihood (1–5), Impact (1–5), current protection, and estimated rupee loss.
              Your Security Score updates live.
            </p>
          </div>
          <span className="mono" style={pillBadge('#d1fae5', '#065f46')}>
            Live Score: {metrics.summary.scoreBefore} / 100
          </span>
        </div>

        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: '0.79rem', color: '#475569', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600 }}>
            <Sparkles size={13} color="#2563eb" /> Quick-add common SME threats:
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {PRESET_THREATS.map((p) => {
              const alreadyAdded = metrics.threats.some(
                (t) => t.title.toLowerCase() === p.title.toLowerCase()
              );
              return (
                <button
                  key={p.title}
                  type="button"
                  className="btn-glass-secondary"
                  style={{
                    padding: '6px 13px',
                    fontSize: '0.8rem',
                    opacity: alreadyAdded ? 0.45 : 1,
                  }}
                  disabled={alreadyAdded || busyId === p.title}
                  onClick={() => handleAddPreset(p)}
                >
                  <Plus size={13} /> {p.title}
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ display: 'grid', gap: 12, marginBottom: 20 }}>
          {metrics.threats.map((t) => (
            <div
              key={t.id}
              className="glass-subcard"
              style={{
                padding: '16px 18px',
                display: 'grid',
                gap: 12,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <strong style={{ fontSize: '0.98rem', color: '#0f172a' }}>{t.title}</strong>
                    <span style={pillBadge('#dbeafe', '#1d4ed8')}>{t.category}</span>
                    {t.source === 'shadow-ai' && (
                      <span style={pillBadge('#fef3c7', '#92400e')}>From Shadow AI</span>
                    )}
                  </div>
                  <p style={{ fontSize: '0.84rem', color: '#475569', margin: '4px 0 0' }}>
                    {t.plainDescription}
                  </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Risk Score</div>
                    <div className="mono" style={{ fontWeight: 700, fontSize: '1.05rem', color: '#c2410c' }}>
                      {t.residualBefore} / 25
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteThreat(t.id)}
                    style={iconDangerBtn}
                    title="Delete threat"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                  gap: 10,
                }}
              >
                <label style={miniLabel}>
                  <span>How often could this happen?</span>
                  <select
                    value={t.likelihood}
                    onChange={(e) => handleUpdateThreat(t.id, { likelihood: Number(e.target.value) })}
                    className="glass-input"
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n}>
                        {n} — {['Very Rare', 'Unlikely', 'Could Happen', 'Likely', 'Very Likely'][n - 1]}
                      </option>
                    ))}
                  </select>
                </label>

                <label style={miniLabel}>
                  <span>How badly would it hurt?</span>
                  <select
                    value={t.impact}
                    onChange={(e) => handleUpdateThreat(t.id, { impact: Number(e.target.value) })}
                    className="glass-input"
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n}>
                        {n} — {['Tiny Delay', 'Minor Trouble', 'Moderate Cost', 'Major Disruption', 'Severe / Stops Work'][n - 1]}
                      </option>
                    ))}
                  </select>
                </label>

                <label style={miniLabel}>
                  <span>How protected are you today?</span>
                  <select
                    value={t.controlEffectiveness}
                    onChange={(e) =>
                      handleUpdateThreat(t.id, { controlEffectiveness: Number(e.target.value) })
                    }
                    className="glass-input"
                  >
                    <option value={0}>No protection yet (0%)</option>
                    <option value={0.3}>Basic setup (30%)</option>
                    <option value={0.5}>Good controls (50%)</option>
                    <option value={0.7}>Strong protection (70%)</option>
                  </select>
                </label>

                <label style={miniLabel}>
                  <span>If it happens once, est. cost (₹)</span>
                  <div style={{ display: 'flex', alignItems: 'center', position: 'relative' }}>
                    <IndianRupee size={13} color="#64748b" style={{ position: 'absolute', left: 10 }} />
                    <input
                      type="number"
                      min={10000}
                      step={25000}
                      defaultValue={t.estimatedLossInr}
                      onBlur={(e) =>
                        handleUpdateThreat(t.id, { estimatedLossInr: Number(e.target.value) })
                      }
                      className="glass-input mono"
                      style={{ paddingLeft: 26 }}
                    />
                  </div>
                </label>
              </div>

              <div style={{ fontSize: '0.79rem', color: '#475569' }}>
                Possible yearly cost today:{' '}
                <strong className="mono" style={{ color: '#0f172a' }}>
                  {formatINR(t.expectedAnnualLossBefore, { compact: true })} / yr
                </strong>
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleAddThreat}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
            gap: 10,
            padding: 14,
            borderRadius: 18,
            background: 'rgba(255,255,255,0.48)',
            border: '1px dashed rgba(148,163,184,0.45)',
          }}
        >
          <input
            type="text"
            placeholder="Custom threat (e.g. Unpatched CRM)"
            value={threatForm.title}
            onChange={(e) => setThreatForm({ ...threatForm, title: e.target.value })}
            className="glass-input"
            required
          />
          <select
            value={threatForm.likelihood}
            onChange={(e) => setThreatForm({ ...threatForm, likelihood: Number(e.target.value) })}
            className="glass-input"
          >
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>Likelihood: {n}</option>
            ))}
          </select>
          <select
            value={threatForm.impact}
            onChange={(e) => setThreatForm({ ...threatForm, impact: Number(e.target.value) })}
            className="glass-input"
          >
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>Impact: {n}</option>
            ))}
          </select>
          <input
            type="number"
            min={10000}
            step={25000}
            placeholder="Est. Loss (₹)"
            value={threatForm.estimatedLossInr}
            onChange={(e) =>
              setThreatForm({ ...threatForm, estimatedLossInr: Number(e.target.value) })
            }
            className="glass-input"
          />
          <button type="submit" className="btn-glass-secondary" disabled={busyId === 'add-threat'}>
            <Plus size={16} /> Add Threat
          </button>
        </form>
      </section>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button type="button" className="btn-glass-coral" onClick={onNext}>
          Continue → Shadow AI & Apps <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}

const pillBadge = (bg, color) => ({
  padding: '3px 11px',
  borderRadius: 999,
  fontSize: '0.75rem',
  fontWeight: 700,
  background: bg,
  color,
});

const tagWhite = {
  fontSize: '0.72rem',
  padding: '2px 9px',
  borderRadius: 999,
  background: 'rgba(255,255,255,0.78)',
  color: '#334155',
  fontWeight: 600,
};

const iconDangerBtn = {
  background: 'rgba(255,255,255,0.8)',
  border: '1px solid rgba(244,63,94,0.28)',
  color: '#e11d48',
  borderRadius: 9,
  padding: '5px 7px',
  cursor: 'pointer',
};

const miniLabel = {
  display: 'grid',
  gap: 4,
  fontSize: '0.75rem',
  fontWeight: 600,
  color: '#475569',
};

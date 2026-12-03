import React, { useState } from 'react';
import {
  Bot,
  Plus,
  Trash2,
  Download,
  Printer,
  ShieldCheck,
  AlertTriangle,
  Info,
  ArrowRight,
  Sparkles,
  UserX,
  Calculator,
  Laptop,
  ChevronDown,
} from 'lucide-react';
import { api } from '../api/client.js';
import { formatINR } from '../utils/formatters.js';

const DATA_OPTIONS = [
  'Customer Emails & Phone Lists',
  'GST Invoices & Bank Statements',
  'Staff Salary / HR Records',
  'Internal Strategy & Pricing Sheets',
  'Public Marketing Drafts Only',
];

export default function ShadowAiModule({ workspace, metrics, onWorkspaceUpdate, onNext }) {
  const [step, setStep] = useState(1); // 1: Discover, 2: Analyze, 3: Lock-In
  const [expandedRow, setExpandedRow] = useState(null);
  const [guardrails, setGuardrails] = useState({
    noClientNames: true,
    noFinancials: true,
    approvedOnly: false,
  });
  const [form, setForm] = useState({
    toolName: '',
    category: 'Generative AI',
    dataShared: DATA_OPTIONS[0],
    usersCount: 5,
    approved: false,
    notes: '',
  });
  const [busy, setBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const companyName = workspace.onboarding?.companyName || 'Our Company';
  const apps = workspace.shadowApps || [];
  const shadowThreats = (metrics.threats || []).filter((t) => t.source === 'shadow-ai');
  const totalAiExposure = shadowThreats.reduce(
    (sum, t) => sum + (Number(t.expectedAnnualLossBefore) || 0),
    0
  );
  const gaugePct = Math.min(100, Math.round((totalAiExposure / 300000) * 100));

  async function handleAddApp(e) {
    e.preventDefault();
    if (!form.toolName.trim()) return;
    setBusy(true);
    setStatusMsg('');
    try {
      const updated = await api.addShadowApp(form);
      onWorkspaceUpdate(updated);
      setStatusMsg(
        form.approved
          ? `Added "${form.toolName}" as an approved tool.`
          : `Added "${form.toolName}" — flagged in Threat Register & updated score to ${updated.metrics.summary.scoreBefore}/100.`
      );
      setForm({ ...form, toolName: '', notes: '' });
    } finally {
      setBusy(false);
    }
  }

  async function handleDeleteApp(id) {
    setBusy(true);
    try {
      const updated = await api.deleteShadowApp(id);
      onWorkspaceUpdate(updated);
    } finally {
      setBusy(false);
    }
  }

  function buildPolicyText() {
    const today = new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    const rules = [];
    if (guardrails.noClientNames) {
      rules.push(
        '1. Data Sanitization: All staff MUST remove customer names, phone numbers, and addresses before pasting into any AI tool.'
      );
    }
    if (guardrails.noFinancials) {
      rules.push(
        '2. Financial Privacy: Under NO circumstances are Tally exports, GST invoices, or payroll sheets to be shared with consumer AI services.'
      );
    }
    if (guardrails.approvedOnly) {
      rules.push(
        '3. Approved Tools Only: Unlisted shadow AI tools and unknown online file converters are restricted for work data.'
      );
    }
    return `AI & APP SAFETY POLICY
Organization: ${companyName}
Effective Date: ${today}

${rules.join('\n\n')}

Approved Tools: ${apps.filter((a) => a.approved).map((a) => a.toolName).join(', ') || 'Company-approved workspaces only'}
Flagged for Review: ${apps.filter((a) => !a.approved).map((a) => a.toolName).join(', ') || 'None'}

Owner Approval: ________________________   Date: ______________`;
  }

  function handleDownloadPolicy() {
    const blob = new Blob([buildPolicyText()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${companyName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-ai-policy.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="animate-fade-up" style={{ display: 'grid', gap: 24 }}>
      {/* Top Sentinel Header + Total AI Exposure Gauge */}
      <div
        className="no-print"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 46,
              height: 46,
              borderRadius: 16,
              background: '#A67C52',
              color: '#ffffff',
              display: 'grid',
              placeItems: 'center',
              boxShadow: '0 8px 22px rgba(166,124,82,0.25)',
            }}
          >
            <Bot size={24} />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '1.15rem', color: '#1E293B' }}>
              AI & App Audit
            </div>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Shadow AI Sentinel
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            background: 'rgba(255,255,255,0.85)',
            padding: '12px 22px',
            borderRadius: '1.75rem',
            border: '1px solid #ffffff',
            boxShadow: '0 8px 24px rgba(0,0,0,0.05)',
          }}
        >
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.68rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase' }}>
              Yearly AI Exposure
            </div>
            <div className="mono" style={{ fontSize: '1.35rem', fontWeight: 700, color: '#A67C52' }}>
              {formatINR(totalAiExposure, { compact: true })}
            </div>
          </div>
          <div style={{ width: 110, height: 8, background: '#f1f5f9', borderRadius: 999, overflow: 'hidden' }}>
            <div
              style={{
                width: `${gaugePct}%`,
                height: '100%',
                background: '#A67C52',
                transition: 'width 0.6s ease',
              }}
            />
          </div>
        </div>
      </div>

      {/* 3-Step Stepper */}
      <div className="no-print" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16 }}>
        {[
          { n: 1, label: 'Discover' },
          { n: 2, label: 'Analyze' },
          { n: 3, label: 'Lock-In' },
        ].map((s, i) => (
          <React.Fragment key={s.n}>
            <button
              type="button"
              onClick={() => setStep(s.n)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 6,
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  display: 'grid',
                  placeItems: 'center',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  background: step === s.n ? '#A67C52' : step > s.n ? '#5B8DB3' : '#ffffff',
                  color: step >= s.n ? '#ffffff' : '#cbd5e1',
                  border: step < s.n ? '2px solid #e2e8f0' : 'none',
                }}
              >
                {s.n}
              </div>
              <span
                style={{
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: step === s.n ? '#A67C52' : step > s.n ? '#5B8DB3' : '#94a3b8',
                }}
              >
                {s.label}
              </span>
            </button>
            {i < 2 && <div style={{ width: 64, height: 2, background: '#e2e8f0', marginBottom: 18 }} />}
          </React.Fragment>
        ))}
      </div>

      {/* ================= STEP 1: DISCOVER ================= */}
      {step === 1 && (
        <div className="animate-fade-up" style={{ display: 'grid', gap: 22 }}>
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ fontSize: '1.85rem', fontWeight: 700, color: '#1E293B' }}>
              We found <span style={{ color: '#A67C52' }}>{apps.length} AI & web tools</span> in use
            </h2>
            <p style={{ color: '#64748b', marginTop: 6 }}>
              Add any other AI or third-party tools your staff use—unapproved tools update your Risk Score live.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
              gap: 18,
            }}
          >
            {apps.map((app) => (
              <div
                key={app.id}
                className="liquid-glass liquid-glass-interactive"
                style={{
                  padding: 24,
                  borderRadius: '2.2rem',
                  background: '#ffffff',
                  display: 'grid',
                  gap: 12,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    style={{
                      fontSize: '0.7rem',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      padding: '4px 10px',
                      borderRadius: 999,
                      background: app.approved ? '#d1fae5' : app.riskLevel === 'High' ? '#ffe4e6' : '#fef3c7',
                      color: app.approved ? '#047857' : app.riskLevel === 'High' ? '#be123c' : '#b45309',
                    }}
                  >
                    {app.approved ? 'Approved' : `${app.riskLevel} Risk`}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDeleteApp(app.id)}
                    style={{
                      background: '#fff1f2',
                      border: 'none',
                      color: '#e11d48',
                      borderRadius: 8,
                      padding: '5px 7px',
                      cursor: 'pointer',
                    }}
                    title="Remove tool"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>

                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1E293B' }}>{app.toolName}</h3>
                  <div style={{ fontSize: '0.78rem', color: '#94a3b8', fontWeight: 600 }}>
                    {app.category} • ~{app.usersCount} staff
                  </div>
                </div>

                <div
                  style={{
                    padding: '10px 12px',
                    borderRadius: 12,
                    background: '#f8fafc',
                    fontSize: '0.82rem',
                    color: '#475569',
                  }}
                >
                  Data shared: <strong style={{ color: '#1E293B' }}>{app.dataShared}</strong>
                </div>
              </div>
            ))}
          </div>

          {/* Add Tool Form */}
          <form
            onSubmit={handleAddApp}
            style={{
              background: '#ffffff',
              padding: 20,
              borderRadius: '1.75rem',
              border: '1px solid #e7e5e4',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
              gap: 10,
              alignItems: 'center',
            }}
          >
            <input
              type="text"
              placeholder="Tool name (e.g. Free AI Writer)"
              value={form.toolName}
              onChange={(e) => setForm({ ...form, toolName: e.target.value })}
              className="glass-input"
              required
            />
            <select
              value={form.dataShared}
              onChange={(e) => setForm({ ...form, dataShared: e.target.value })}
              className="glass-input"
            >
              {DATA_OPTIONS.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
            <select
              value={form.approved ? 'yes' : 'no'}
              onChange={(e) => setForm({ ...form, approved: e.target.value === 'yes' })}
              className="glass-input"
            >
              <option value="no">Unapproved (Shadow AI)</option>
              <option value="yes">Approved by Management</option>
            </select>
            <button type="submit" className="btn-glass-secondary" disabled={busy}>
              <Plus size={16} /> Add Tool
            </button>
          </form>

          {statusMsg && (
            <div style={{ padding: '10px 14px', borderRadius: 12, background: '#E8EFE8', color: '#292524', fontSize: '0.86rem' }}>
              {statusMsg}
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <button
              type="button"
              onClick={() => setStep(2)}
              style={{
                background: '#A67C52',
                color: '#ffffff',
                fontWeight: 700,
                padding: '14px 32px',
                borderRadius: '1.5rem',
                border: 'none',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                fontSize: '1rem',
              }}
            >
              Analyze These Risks <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* ================= STEP 2: ANALYZE ================= */}
      {step === 2 && (
        <div className="animate-fade-up" style={{ display: 'grid', gap: 22 }}>
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ fontSize: '1.85rem', fontWeight: 700, color: '#1E293B' }}>
              Deep Dive Analysis
            </h2>
            <p style={{ color: '#64748b', marginTop: 6 }}>
              Click any row to see why it matters and what to do.
            </p>
          </div>

          <div
            style={{
              background: '#ffffff',
              borderRadius: '2rem',
              border: '1px solid #e7e5e4',
              overflow: 'hidden',
            }}
          >
            {apps.map((app) => {
              const isOpen = expandedRow === app.id;
              return (
                <div key={app.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <button
                    type="button"
                    onClick={() => setExpandedRow(isOpen ? null : app.id)}
                    style={{
                      width: '100%',
                      padding: '20px 26px',
                      background: 'transparent',
                      border: 'none',
                      display: 'grid',
                      gridTemplateColumns: '2fr 1fr auto',
                      alignItems: 'center',
                      gap: 12,
                      textAlign: 'left',
                      cursor: 'pointer',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '1rem', color: '#1E293B' }}>
                        {app.toolName}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{app.dataShared}</div>
                    </div>
                    <span
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        color: app.approved ? '#047857' : '#b45309',
                      }}
                    >
                      {app.approved ? 'Safe / Approved' : `${app.riskLevel} Risk`}
                    </span>
                    <ChevronDown
                      size={18}
                      color="#64748b"
                      style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}
                    />
                  </button>
                  {isOpen && (
                    <div
                      style={{
                        padding: '16px 26px 22px',
                        background: '#FDFCF8',
                        borderTop: '1px solid #f1f5f9',
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                        gap: 16,
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.84rem', marginBottom: 4 }}>
                          Privacy Risk:
                        </div>
                        <p style={{ fontSize: '0.82rem', color: '#57534e', margin: 0 }}>
                          {app.approved
                            ? 'Approved tool with managed business access.'
                            : 'Free consumer tiers may store or train on pasted customer/financial data.'}
                        </p>
                      </div>
                      <div style={{ padding: 14, borderRadius: 12, background: '#ffffff', border: '1px solid #e7e5e4' }}>
                        <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', marginBottom: 4 }}>
                          Practical Advice
                        </div>
                        <div style={{ fontSize: '0.83rem', fontWeight: 600, color: '#1E293B' }}>
                          {app.approved
                            ? 'Keep access limited to staff who need it.'
                            : 'Turn off training/history or move staff to an approved workspace.'}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <button
              type="button"
              onClick={() => setStep(3)}
              style={{
                background: '#5B8DB3',
                color: '#ffffff',
                fontWeight: 700,
                padding: '14px 32px',
                borderRadius: '1.5rem',
                border: 'none',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                fontSize: '1rem',
              }}
            >
              Let's Lock This In! <Sparkles size={18} />
            </button>
          </div>
        </div>
      )}

      {/* ================= STEP 3: LOCK-IN POLICY ================= */}
      {step === 3 && (
        <div
          className="animate-fade-up"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 24,
            alignItems: 'start',
          }}
        >
          <div className="no-print" style={{ display: 'grid', gap: 16 }}>
            <div>
              <h2 style={{ fontSize: '1.6rem', fontWeight: 700, color: '#1E293B' }}>
                Customize Your Guardrails
              </h2>
              <p style={{ color: '#64748b', marginTop: 4 }}>
                Toggle rules for {companyName} staff below.
              </p>
            </div>

            <div
              style={{
                background: '#ffffff',
                padding: 20,
                borderRadius: '2rem',
                border: '1px solid #e7e5e4',
                display: 'grid',
                gap: 12,
              }}
            >
              <GuardrailToggle
                icon={UserX}
                title="No Client Names"
                sub="Staff must anonymize customer details"
                checked={guardrails.noClientNames}
                onChange={(v) => setGuardrails({ ...guardrails, noClientNames: v })}
              />
              <GuardrailToggle
                icon={Calculator}
                title="No Financials"
                sub="Strictly no Tally or GST files in public AI"
                checked={guardrails.noFinancials}
                onChange={(v) => setGuardrails({ ...guardrails, noFinancials: v })}
              />
              <GuardrailToggle
                icon={Laptop}
                title="Approved Only"
                sub="Restrict unlisted shadow AI tools"
                checked={guardrails.approvedOnly}
                onChange={(v) => setGuardrails({ ...guardrails, approvedOnly: v })}
              />
            </div>

            <button type="button" className="btn-glass-coral" onClick={onNext}>
              View Updated Risk Dashboard <ArrowRight size={16} />
            </button>
          </div>

          <div
            style={{
              background: '#ffffff',
              padding: '32px 28px',
              borderRadius: '2.5rem',
              border: '1px solid #e7e5e4',
              boxShadow: '0 20px 50px -15px rgba(0,0,0,0.08)',
            }}
          >
            <div style={{ textAlign: 'center', marginBottom: 20 }}>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 16,
                  background: 'rgba(91, 141, 179, 0.12)',
                  color: '#5B8DB3',
                  display: 'grid',
                  placeItems: 'center',
                  margin: '0 auto 10px',
                }}
              >
                <ShieldCheck size={28} />
              </div>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 700 }}>AI Safety Policy</h3>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase' }}>
                {companyName} • Internal Policy
              </div>
            </div>

            <pre
              style={{
                whiteSpace: 'pre-wrap',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.84rem',
                lineHeight: 1.6,
                padding: 18,
                borderRadius: 16,
                background: '#FDFCF8',
                border: '1px solid #f1f5f9',
                color: '#292524',
                margin: '0 0 18px',
              }}
            >
              {buildPolicyText()}
            </pre>

            <div className="no-print" style={{ display: 'flex', gap: 10 }}>
              <button
                type="button"
                className="btn-glass-secondary"
                style={{ flex: 1 }}
                onClick={() => window.print()}
              >
                <Printer size={15} /> Print PDF
              </button>
              <button
                type="button"
                style={{
                  flex: 1,
                  padding: '12px 18px',
                  borderRadius: 999,
                  border: 'none',
                  background: '#A67C52',
                  color: '#ffffff',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                }}
                onClick={handleDownloadPolicy}
              >
                <Download size={15} /> Download Policy
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function GuardrailToggle({ icon: Icon, title, sub, checked, onChange }) {
  return (
    <label
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 12,
        borderRadius: 16,
        background: '#FDFCF8',
        cursor: 'pointer',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 12,
            background: '#EFEDF4',
            color: '#A67C52',
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <Icon size={18} />
        </div>
        <div>
          <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#1E293B' }}>{title}</div>
          <div style={{ fontSize: '0.76rem', color: '#78716C' }}>{sub}</div>
        </div>
      </div>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        style={{ width: 18, height: 18, accentColor: '#5B8DB3', cursor: 'pointer' }}
      />
    </label>
  );
}

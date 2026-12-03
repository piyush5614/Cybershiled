import React, { useState } from 'react';
import {
  LifeBuoy,
  CheckSquare,
  Square,
  PhoneCall,
  Copy,
  Check,
  ArrowRight,
  AlertTriangle,
} from 'lucide-react';
import { api } from '../api/client.js';

const STAGES = [
  { name: 'Detect', tile: 'tile-sky', color: '#1d4ed8', desc: 'Confirm what happened & preserve evidence calmly' },
  { name: 'Contain', tile: 'tile-peach', color: '#c2410c', desc: 'Stop spread, lock logins, protect bank accounts' },
  { name: 'Recover', tile: 'tile-mint', color: '#047857', desc: 'Restore clean access, scan devices, check rules' },
  { name: 'Communicate', tile: 'tile-lavender', color: '#6d28d9', desc: 'Inform staff, partners, and customers honestly' },
];

export default function IncidentGuideModule({
  workspace,
  onWorkspaceUpdate,
  flaggedAlert,
  embedded = false,
  onNext,
}) {
  const [copied, setCopied] = useState(false);
  const checklist = workspace.incidentChecklist || [];
  const companyName = workspace.onboarding?.companyName || 'Our Company';

  const customerTemplate = `Subject: Important Security Notice from ${companyName}

Dear Customer,

We are writing to share an update out of an abundance of caution. On [Date], we identified a suspicious message/unauthorized sign-in attempt affecting [briefly describe: e.g., one staff email inbox].

What we did immediately:
• Locked the affected account and reset credentials across our team.
• Verified no unauthorized changes were made to payment instructions.

What you should do:
• Please ignore any recent email asking you to change bank/UPI details or click unusual links—always confirm payment updates with us on our official phone number [Phone].

We apologise for any inconvenience and appreciate your trust.
Sincerely,
Management Team, ${companyName}`;

  async function handleToggle(id) {
    const updated = await api.toggleIncidentStep(id);
    onWorkspaceUpdate(updated);
  }

  function handleCopyTemplate() {
    navigator.clipboard?.writeText(customerTemplate);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  const doneCount = checklist.filter((i) => i.done).length;

  return (
    <div className="animate-fade-up" style={{ display: 'grid', gap: 20 }}>
      <div className="liquid-glass" style={{ padding: '22px 26px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: 14,
          }}
        >
          <div>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#2563eb', letterSpacing: '0.06em' }}>
              MODULE 5 • INCIDENT-RESPONSE GUIDE (DEMO CHECKLIST)
            </div>
            <h2 style={{ fontSize: '1.4rem', margin: '4px 0 6px', display: 'flex', alignItems: 'center', gap: 10 }}>
              <LifeBuoy size={21} color="#059669" /> Calm 4-Step Incident Response Checklist
            </h2>
            <p style={{ fontSize: '0.88rem', color: '#475569', margin: 0 }}>
              Follow Detect → Contain → Recover → Communicate in order. Check off actions as your team completes them.
            </p>
          </div>
          <div className="mono" style={{ fontSize: '0.9rem', color: '#047857', fontWeight: 700 }}>
            {doneCount} / {checklist.length} Steps Checked
          </div>
        </div>

        {flaggedAlert && (
          <div
            style={{
              marginTop: 14,
              padding: '12px 16px',
              borderRadius: 14,
              background: '#ffe4e6',
              border: '1px solid #fecdd3',
              display: 'flex',
              gap: 10,
              fontSize: '0.84rem',
            }}
          >
            <AlertTriangle size={17} color="#be123c" style={{ flexShrink: 0, marginTop: 2 }} />
            <div style={{ color: '#881337' }}>
              <strong>Triggered by Flagged Message:</strong>{' '}
              {flaggedAlert.sender ? `From "${flaggedAlert.sender}" — ` : ''}
              “{flaggedAlert.messageText.slice(0, 130)}
              {flaggedAlert.messageText.length > 130 ? '...' : ''}”
            </div>
          </div>
        )}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: 16,
        }}
      >
        {STAGES.map((stage) => {
          const items = checklist.filter((i) => i.stage === stage.name);
          return (
            <div key={stage.name} className={`bento-tile ${stage.tile}`} style={{ padding: 20 }}>
              <div
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.07em',
                  color: stage.color,
                  marginBottom: 4,
                }}
              >
                {stage.name}
              </div>
              <div style={{ fontSize: '0.82rem', color: '#334155', marginBottom: 14 }}>
                {stage.desc}
              </div>

              <div style={{ display: 'grid', gap: 10 }}>
                {items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleToggle(item.id)}
                    style={{
                      textAlign: 'left',
                      padding: 12,
                      borderRadius: 14,
                      background: item.done ? 'rgba(255, 255, 255, 0.92)' : 'rgba(255, 255, 255, 0.65)',
                      border: item.done ? '1px solid #34d399' : '1px solid rgba(255,255,255,0.9)',
                      color: '#0f172a',
                      cursor: 'pointer',
                      display: 'flex',
                      gap: 10,
                      alignItems: 'flex-start',
                    }}
                  >
                    {item.done ? (
                      <CheckSquare size={18} color="#059669" style={{ flexShrink: 0, marginTop: 2 }} />
                    ) : (
                      <Square size={18} color="#94a3b8" style={{ flexShrink: 0, marginTop: 2 }} />
                    )}
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.87rem' }}>{item.title}</div>
                      <div style={{ fontSize: '0.78rem', color: '#475569', marginTop: 3 }}>
                        {item.detail}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: 18,
        }}
      >
        <section className="liquid-glass" style={{ padding: 22 }}>
          <h3 style={{ fontSize: '1.08rem', display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <PhoneCall size={18} color="#2563eb" /> Who to Call Immediately (India SME Contacts)
          </h3>
          <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 8, fontSize: '0.86rem', color: '#334155' }}>
            <li>
              <strong>Your Bank Fraud Helpline:</strong> Call immediately if money, OTP, or UPI was shared to freeze transfers.
            </li>
            <li>
              <strong>National Cyber Crime Helpline:</strong> Dial <strong className="mono" style={{ color: '#c2410c' }}>1930</strong> or report at{' '}
              <span className="mono">cybercrime.gov.in</span>.
            </li>
            <li>
              <strong>CERT-In (Indian Computer Emergency Response Team):</strong>{' '}
              <span className="mono">incident@cert-in.org.in</span> for ransomware or business breaches.
            </li>
            <li>
              <strong>Your IT Lead / Hosting Support:</strong> Revoke active sessions and inspect email forwarding rules.
            </li>
          </ul>
        </section>

        <section className="liquid-glass" style={{ padding: 22 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <h3 style={{ fontSize: '1.08rem' }}>What to Tell Customers (Template)</h3>
            <button
              type="button"
              className="btn-glass-secondary"
              style={{ padding: '6px 12px', fontSize: '0.78rem' }}
              onClick={handleCopyTemplate}
            >
              {copied ? <Check size={14} color="#059669" /> : <Copy size={14} />}
              {copied ? 'Copied' : 'Copy Text'}
            </button>
          </div>
          <pre
            style={{
              margin: 0,
              whiteSpace: 'pre-wrap',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.8rem',
              lineHeight: 1.55,
              padding: 14,
              borderRadius: 12,
              background: 'rgba(255,255,255,0.78)',
              border: '1px solid rgba(148,163,184,0.24)',
              color: '#334155',
              maxHeight: 200,
              overflowY: 'auto',
            }}
          >
            {customerTemplate}
          </pre>
        </section>
      </div>

      {!embedded && onNext && (
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="button" className="btn-glass-coral" onClick={onNext}>
            Complete Flow → Re-Assessment Summary <ArrowRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}

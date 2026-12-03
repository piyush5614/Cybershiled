import React, { useState } from 'react';
import {
  MailWarning,
  ShieldAlert,
  ShieldCheck,
  SearchCheck,
  Info,
  ArrowRight,
  LifeBuoy,
} from 'lucide-react';
import IncidentGuideModule from './IncidentGuideModule.jsx';

const SAMPLE_MESSAGES = [
  {
    label: 'Fake GST Suspension Link',
    sender: 'alerts@gst-portal-verify.xyz',
    body: 'URGENT: Your GST portal & business bank account will be suspended within 2 hours! Verify KYC immediately at http://gst-verify-india.xyz/login and enter your admin password and OTP.',
  },
  {
    label: 'Supplier UPI Change Scam',
    sender: 'accounts@rajesh-pack-support.info',
    body: 'Hi, this is from Rajesh Packaging. Our usual bank account is under audit—please transfer today’s ₹85,000 invoice to our new UPI ID urgently before 4 PM.',
  },
  {
    label: 'Normal Internal Email',
    sender: 'priya@aaravretail.in',
    body: 'Hi team, quick reminder that our monthly inventory review is tomorrow at 11 AM in the main office. Please bring your laptops.',
  },
];

function analyzeMessage(sender, body) {
  const full = `${sender} ${body}`.toLowerCase();
  const reasons = [];

  const urgentWords = [
    'urgent',
    'urgently',
    'immediately',
    'suspended',
    'blocked',
    'within 2 hours',
    'within 24 hours',
    'last warning',
    'penalty',
    'before 4 pm',
    'act now',
  ];
  const matchedUrgent = urgentWords.filter((w) => full.includes(w));
  if (matchedUrgent.length > 0) {
    reasons.push({
      rule: 'Urgent or Pressuring Language',
      detail: `Uses urgency phrases (${matchedUrgent.slice(0, 3).join(', ')}) to rush you before checking.`,
      weight: 1,
    });
  }

  const urlMatches = body.match(/https?:\/\/[^\s]+/gi) || [];
  const hasHttpOnly = urlMatches.some((u) => u.toLowerCase().startsWith('http://'));
  const hasOddTld = /\.(xyz|top|click|info|tk|ml|ru)(\/|\b)/i.test(full);
  const hasShortener = /(bit\.ly|tinyurl\.com|rb\.gy|t\.co)/i.test(full);
  if (hasHttpOnly || hasOddTld || hasShortener) {
    reasons.push({
      rule: 'Odd or Unverified Link / Domain',
      detail:
        'Contains an insecure http:// link, shortener, or unusual domain ending (.xyz / .info) instead of an official .gov.in or company domain.',
      weight: 2,
    });
  }

  const sensitiveRequests = [
    'password',
    'otp',
    'pin',
    'cvv',
    'kyc',
    'upi',
    'bank account',
    'transfer',
    'gift card',
    'verify',
  ];
  const matchedSensitive = sensitiveRequests.filter((w) => full.includes(w));
  if (matchedSensitive.length > 0) {
    reasons.push({
      rule: 'Asks for Passwords, OTP, KYC, or Payment Changes',
      detail: `Mentions sensitive triggers (${matchedSensitive.slice(0, 4).join(', ')}). Legitimate banks/govt portals never ask for passwords or OTPs over links.`,
      weight: 2,
    });
  }

  if (
    sender.trim() &&
    /verify|support|update|secure/i.test(sender) &&
    /\.(xyz|info|top|click)/i.test(sender)
  ) {
    reasons.push({
      rule: 'Unverified / Lookalike Sender Address',
      detail: `Sender "${sender}" combines trust words ("verify"/"support") with a non-official domain.`,
      weight: 1,
    });
  }

  const totalScore = reasons.reduce((s, r) => s + r.weight, 0);
  const flagged = totalScore >= 2 || reasons.length >= 2;

  return {
    flagged,
    reasons,
    checkedAt: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
  };
}

export default function PhishingCheckerModule({
  workspace,
  onWorkspaceUpdate,
  onFlaggedAlert,
  onNext,
}) {
  const [sender, setSender] = useState(SAMPLE_MESSAGES[0].sender);
  const [messageText, setMessageText] = useState(SAMPLE_MESSAGES[0].body);
  const [result, setResult] = useState(null);

  function handleCheck(e) {
    e.preventDefault();
    const analysis = analyzeMessage(sender, messageText);
    setResult(analysis);
    if (analysis.flagged && onFlaggedAlert) {
      onFlaggedAlert({ sender, messageText, ...analysis });
    }
  }

  function loadSample(sample) {
    setSender(sample.sender);
    setMessageText(sample.body);
    setResult(null);
  }

  return (
    <div className="animate-fade-up" style={{ display: 'grid', gap: 20 }}>
      <div className="bento-tile tile-cream" style={{ padding: '22px 26px' }}>
        <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#b45309', letterSpacing: '0.06em' }}>
          MODULE 4 • STAFF AWARENESS DEMO (RULE-BASED)
        </div>
        <h2 style={{ fontSize: '1.4rem', margin: '4px 0 8px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <MailWarning size={21} color="#d97706" /> Phishing & Scam Message Checker
        </h2>
        <div
          style={{
            padding: '10px 14px',
            borderRadius: 12,
            background: 'rgba(255,255,255,0.78)',
            border: '1px solid #fde68a',
            display: 'flex',
            gap: 10,
            fontSize: '0.83rem',
            color: '#78350f',
          }}
        >
          <Info size={16} style={{ flexShrink: 0, marginTop: 2 }} />
          <span>
            <strong>Rule-Based Awareness Tool Only:</strong> Checks transparent text rules (urgent
            wording, odd links, lookalike senders, password/payment requests). This is{' '}
            <strong>NOT AI detection</strong> and we do not claim accuracy—when in doubt, call the
            sender on an official number.
          </span>
        </div>
      </div>

      <section className="liquid-glass" style={{ padding: '24px 26px' }}>
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: '0.8rem', color: '#475569', fontWeight: 600, marginBottom: 8 }}>
            Load a sample SME message to test:
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {SAMPLE_MESSAGES.map((s) => (
              <button
                key={s.label}
                type="button"
                className="btn-glass-secondary"
                style={{ padding: '6px 13px', fontSize: '0.8rem' }}
                onClick={() => loadSample(s)}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleCheck} style={{ display: 'grid', gap: 14 }}>
          <label style={{ display: 'grid', gap: 5, fontSize: '0.82rem', fontWeight: 600, color: '#334155' }}>
            <span>Sender Email or Phone (optional)</span>
            <input
              type="text"
              value={sender}
              onChange={(e) => setSender(e.target.value)}
              placeholder="e.g. alerts@gst-portal-verify.xyz"
              className="glass-input"
            />
          </label>

          <label style={{ display: 'grid', gap: 5, fontSize: '0.82rem', fontWeight: 600, color: '#334155' }}>
            <span>Paste Suspicious Email, SMS, or WhatsApp Message</span>
            <textarea
              rows={4}
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              placeholder="Paste message text here..."
              required
              className="glass-input"
              style={{ resize: 'vertical', lineHeight: 1.5 }}
            />
          </label>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit" className="btn-glass-coral">
              <SearchCheck size={16} /> Check Message Rules
            </button>
          </div>
        </form>
      </section>

      {result && (
        <section
          className="liquid-glass animate-fade-up"
          style={{
            padding: '24px 26px',
            background: result.flagged
              ? 'linear-gradient(155deg, rgba(255,228,230,0.85), rgba(255,255,255,0.85))'
              : 'linear-gradient(155deg, rgba(209,250,229,0.85), rgba(255,255,255,0.85))',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
            {result.flagged ? (
              <ShieldAlert size={28} color="#e11d48" />
            ) : (
              <ShieldCheck size={28} color="#059669" />
            )}
            <div>
              <h3 style={{ fontSize: '1.2rem' }}>
                {result.flagged
                  ? 'Flagged: Multiple Scam Red Flags Detected'
                  : 'No Common Rule Red Flags Found'}
              </h3>
              <div style={{ fontSize: '0.82rem', color: '#475569' }}>
                Checked at {result.checkedAt} • Transparent rule scan
              </div>
            </div>
          </div>

          {result.reasons.length > 0 ? (
            <div style={{ display: 'grid', gap: 10, marginBottom: 16 }}>
              {result.reasons.map((r) => (
                <div
                  key={r.rule}
                  style={{
                    padding: '12px 14px',
                    borderRadius: 12,
                    background: 'rgba(255, 255, 255, 0.85)',
                    border: '1px solid #fecdd3',
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: '0.92rem', color: '#be123c' }}>
                    {r.rule}
                  </div>
                  <div style={{ fontSize: '0.84rem', color: '#334155', marginTop: 2 }}>
                    {r.detail}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ fontSize: '0.9rem', color: '#334155', marginBottom: 14 }}>
              No obvious urgent phrasing, odd links, or password/UPI requests matched our basic
              rules. Still double-check the sender directly if a request feels unusual.
            </p>
          )}

          {result.flagged && (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
              <span style={{ fontSize: '0.86rem', color: '#9f1239', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <LifeBuoy size={16} /> Flagged! Incident-Response Guide opened below.
              </span>
              <button type="button" className="btn-glass-primary" onClick={onNext}>
                Open Full Incident Guide <ArrowRight size={16} />
              </button>
            </div>
          )}
        </section>
      )}

      {result?.flagged && (
        <IncidentGuideModule
          workspace={workspace}
          onWorkspaceUpdate={onWorkspaceUpdate}
          flaggedAlert={{ sender, messageText, ...result }}
          embedded
        />
      )}
    </div>
  );
}

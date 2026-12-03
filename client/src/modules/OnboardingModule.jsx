import React, { useState } from 'react';
import {
  ShieldCheck,
  Zap,
  Smartphone,
  Database,
  Users,
  Cpu,
  Lock,
  PartyPopper,
  CheckCircle2,
} from 'lucide-react';
import { api } from '../api/client.js';

const QUESTIONS = [
  {
    key: 'personalUpi',
    icon: Smartphone,
    iconBg: 'rgba(212, 197, 217, 0.35)',
    title: 'Do you use personal phones for UPI customer payments?',
    help: 'Many SMEs use staff phones for GPay/PhonePe. If a phone is lost or hacked, your business account could be drained.',
    options: [
      { label: 'No, Never', val: 'no', delta: 6, hoverBg: '#5B8DB3' },
      { label: 'Sometimes', val: 'some', delta: 4, hoverBg: '#A67C52' },
      { label: 'Yes, Always', val: 'yes', delta: 2, hoverBg: '#e11d48' },
    ],
  },
  {
    key: 'hasOfflineBackups',
    icon: Database,
    iconBg: '#EDE8E0',
    title: 'Is your Tally or accounting data backed up every day?',
    help: 'Data loss due to hardware failure or ransomware is the #1 reason SMEs close down within 6 months.',
    options: [
      { label: 'Yes, Automatic', val: 'yes', delta: 8, hoverBg: '#5B8DB3' },
      { label: 'Manual Weekly', val: 'sometimes', delta: 5, hoverBg: '#A67C52' },
      { label: 'No Backups', val: 'no', delta: 2, hoverBg: '#e11d48' },
    ],
  },
  {
    key: 'exStaffAccess',
    icon: Users,
    iconBg: 'rgba(212, 197, 217, 0.35)',
    title: 'Do ex-employees still have access to company emails?',
    help: 'Forgotten accounts are open doors for hackers. Many breaches happen through old, unmonitored logins.',
    options: [
      { label: 'Access Revoked', val: 'all', delta: 6, hoverBg: '#5B8DB3' },
      { label: 'Not Sure / Some Do', val: 'some', delta: 3, hoverBg: '#e11d48' },
    ],
  },
  {
    key: 'staffUseFreeAi',
    icon: Cpu,
    iconBg: '#EDE8E0',
    title: 'Do you use ChatGPT or AI with sensitive client data?',
    help: 'AI tools save time, but pasting private data can leak your trade secrets to the public web.',
    options: [
      { label: 'Safe Use Only', val: false, delta: 6, hoverBg: '#5B8DB3' },
      { label: 'Yes, For Everything', val: true, delta: 3, hoverBg: '#A67C52' },
    ],
  },
  {
    key: 'practicedIncident',
    icon: Lock,
    iconBg: 'rgba(212, 197, 217, 0.35)',
    title: 'Have you ever practiced what to do if you get hacked?',
    help: 'In a crisis, every minute counts. Knowing who to call (like 1930) can save lakhs in recovery costs.',
    options: [
      { label: 'We have a plan', val: true, delta: 6, hoverBg: '#5B8DB3' },
      { label: 'No, Figuring it out', val: false, delta: 3, hoverBg: '#A67C52' },
    ],
  },
];

export default function OnboardingModule({ workspace, onWorkspaceUpdate, onNext }) {
  const ob = workspace.onboarding || {};
  const companyName = ob.companyName || 'Sharma Electronics, Delhi';

  const [stepIndex, setStepIndex] = useState(0);
  const [liveScore, setLiveScore] = useState(48);
  const [completedData, setCompletedData] = useState(null);
  const [answers, setAnswers] = useState({
    companyName,
    industry: ob.industry || 'Retail & E-Commerce Services',
    employeeCount: ob.employeeCount || '11–25 staff',
    hasWebsiteOrPortal: true,
    storesCustomerData: true,
    staffUseFreeAi: true,
    hasTwoStepLogin: 'some',
    hasOfflineBackups: 'no',
    estimatedLossInr: 350000,
  });
  const [saving, setSaving] = useState(false);

  const currentQ = QUESTIONS[stepIndex];
  const ringOffset = 125.6 - (liveScore / 100) * 125.6;

  async function handleSelectOption(opt) {
    const nextAnswers = { ...answers };
    if (currentQ.key === 'hasOfflineBackups') nextAnswers.hasOfflineBackups = opt.val;
    if (currentQ.key === 'exStaffAccess') nextAnswers.hasTwoStepLogin = opt.val;
    if (currentQ.key === 'staffUseFreeAi') nextAnswers.staffUseFreeAi = opt.val;
    setAnswers(nextAnswers);
    setLiveScore((prev) => Math.min(100, prev + opt.delta));

    if (stepIndex < QUESTIONS.length - 1) {
      setStepIndex(stepIndex + 1);
    } else {
      setSaving(true);
      try {
        const updated = await api.submitQuickCheckup(nextAnswers);
        onWorkspaceUpdate(updated);
        setCompletedData(updated);
      } finally {
        setSaving(false);
      }
    }
  }

  return (
    <div className="animate-fade-up" style={{ maxWidth: 780, margin: '0 auto', display: 'grid', gap: 24 }}>
      {/* Header with Live Animated Score Ring */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 14,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: 14,
              background: '#A67C52',
              color: '#ffffff',
              display: 'grid',
              placeItems: 'center',
              boxShadow: '0 8px 20px rgba(166, 124, 82, 0.25)',
            }}
          >
            <ShieldCheck size={22} />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '1.1rem', color: '#1E293B', lineHeight: 1.1 }}>
              CyberShield
            </div>
            <div style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              30s Business Checkup
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            background: 'rgba(255,255,255,0.75)',
            backdropFilter: 'blur(12px)',
            padding: '10px 20px',
            borderRadius: '1.25rem',
            border: '1px solid #ffffff',
            boxShadow: '0 4px 20px -2px rgba(0,0,0,0.05)',
          }}
        >
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.66rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase' }}>
              Live Risk Score
            </div>
            <div className="mono" style={{ fontSize: '1.3rem', fontWeight: 700, color: '#A67C52' }}>
              {liveScore}
            </div>
          </div>
          <div style={{ position: 'relative', width: 48, height: 48 }}>
            <svg width="48" height="48" style={{ transform: 'rotate(-90deg)' }}>
              <circle cx="24" cy="24" r="20" stroke="#F1F5F9" strokeWidth="4" fill="transparent" />
              <circle
                cx="24"
                cy="24"
                r="20"
                stroke="#A67C52"
                strokeWidth="4"
                fill="transparent"
                strokeDasharray="125.6"
                strokeDashoffset={ringOffset}
                style={{ transition: 'stroke-dashoffset 0.7s cubic-bezier(0.34,1.56,0.64,1)' }}
              />
            </svg>
            <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>
              <Zap size={13} color="#A67C52" />
            </div>
          </div>
        </div>
      </div>

      {/* Title */}
      {!completedData && (
        <div style={{ textAlign: 'center' }}>
          <div
            style={{
              display: 'inline-block',
              padding: '6px 14px',
              borderRadius: 999,
              background: 'rgba(212, 197, 217, 0.25)',
              color: '#7C5E8C',
              fontSize: '0.76rem',
              fontWeight: 700,
              marginBottom: 12,
              border: '1px solid rgba(212, 197, 217, 0.4)',
            }}
          >
            Assessment for: <span style={{ color: '#1E293B' }}>{companyName}</span>
          </div>
          <h1 style={{ fontSize: '1.85rem', fontWeight: 700, color: '#1E293B' }}>
            Let's check your digital pulse.
          </h1>
          <p style={{ color: '#64748b', marginTop: 6, fontSize: '0.94rem' }}>
            Simple questions, no tech-speak. Your safety is our priority.
          </p>
        </div>
      )}

      {/* Progressive Question Card OR Results Screen */}
      {!completedData ? (
        <div
          key={currentQ.key}
          className="animate-fade-up"
          style={{
            background: '#ffffff',
            borderRadius: '2.5rem',
            padding: '36px 34px',
            border: '1px solid #f1f5f9',
            boxShadow: '0 20px 50px -15px rgba(166,124,82,0.12)',
            display: 'grid',
            gap: 24,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 16,
                background: currentQ.iconBg,
                color: '#A67C52',
                display: 'grid',
                placeItems: 'center',
                flexShrink: 0,
              }}
            >
              <currentQ.icon size={24} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1E293B' }}>
                {currentQ.title}
              </h3>
              <p style={{ fontSize: '0.88rem', color: '#64748b', margin: '6px 0 0', lineHeight: 1.5 }}>
                {currentQ.help}
              </p>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(auto-fit, minmax(150px, 1fr))`,
              gap: 12,
            }}
          >
            {currentQ.options.map((opt) => (
              <button
                key={String(opt.val)}
                type="button"
                disabled={saving}
                onClick={() => handleSelectOption(opt)}
                style={{
                  padding: '15px 18px',
                  borderRadius: '1.1rem',
                  border: '1px solid #f1f5f9',
                  background: '#f8fafc',
                  color: '#1E293B',
                  fontWeight: 700,
                  fontSize: '0.92rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = opt.hoverBg;
                  e.currentTarget.style.color = '#ffffff';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#f8fafc';
                  e.currentTarget.style.color = '#1E293B';
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div
          className="animate-fade-up"
          style={{
            background: '#ffffff',
            borderRadius: '2.8rem',
            padding: '36px 34px',
            border: '1px solid #f1f5f9',
            boxShadow: '0 24px 60px -15px rgba(30,41,59,0.1)',
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: 28 }}>
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: '50%',
                background: 'rgba(91, 141, 179, 0.12)',
                color: '#5B8DB3',
                display: 'grid',
                placeItems: 'center',
                margin: '0 auto 16px',
              }}
            >
              <PartyPopper size={34} />
            </div>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#1E293B' }}>
              Checkup Complete!
            </h2>
            <p style={{ color: '#64748b', marginTop: 4 }}>
              Your personalized security roadmap is ready.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: 24,
            }}
          >
            <div style={{ display: 'grid', gap: 20 }}>
              <div>
                <div style={miniCaps}>Generated Assets</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {completedData.workspace.assets.map((a) => (
                    <span
                      key={a.id}
                      style={{
                        padding: '6px 12px',
                        borderRadius: 999,
                        background: '#f1f5f9',
                        color: '#475569',
                        fontSize: '0.76rem',
                        fontWeight: 700,
                      }}
                    >
                      {a.name}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div style={miniCaps}>Top Threats Detected</div>
                <div style={{ display: 'grid', gap: 8 }}>
                  {completedData.metrics.threats.slice(0, 3).map((t) => (
                    <div
                      key={t.id}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '10px 14px',
                        borderRadius: 12,
                        background: t.severity === 'Critical' ? '#fff1f2' : '#fffbeb',
                        border: t.severity === 'Critical' ? '1px solid #ffe4e6' : '1px solid #fef3c7',
                      }}
                    >
                      <span style={{ fontSize: '0.8rem', fontWeight: 700, color: t.severity === 'Critical' ? '#be123c' : '#b45309' }}>
                        {t.title}
                      </span>
                      <span
                        style={{
                          fontSize: '0.65rem',
                          fontWeight: 800,
                          padding: '2px 7px',
                          borderRadius: 6,
                          background: t.severity === 'Critical' ? '#e11d48' : '#d97706',
                          color: '#ffffff',
                        }}
                      >
                        {t.severity.toUpperCase()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div
              style={{
                background: '#f8fafc',
                padding: 22,
                borderRadius: '2rem',
                border: '1px solid #e2e8f0',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 16,
              }}
            >
              <div>
                <div style={miniCaps}>Immediate Top Fixes</div>
                <div style={{ display: 'grid', gap: 10 }}>
                  {completedData.metrics.top5Fixes.slice(0, 5).map((f, i) => (
                    <div key={f.id} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: '50%',
                          background: '#A67C52',
                          color: '#ffffff',
                          display: 'grid',
                          placeItems: 'center',
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          flexShrink: 0,
                        }}
                      >
                        {i + 1}
                      </div>
                      <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#1E293B' }}>
                        {f.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={onNext}
                style={{
                  width: '100%',
                  padding: '14px 20px',
                  borderRadius: 16,
                  border: 'none',
                  background: '#1E293B',
                  color: '#ffffff',
                  fontWeight: 700,
                  fontSize: '0.94rem',
                  cursor: 'pointer',
                }}
              >
                View Risk Dashboard
              </button>
            </div>
          </div>
        </div>
      )}

      <div style={{ textAlign: 'center' }}>
        <div className="font-cursive" style={{ fontSize: '1.65rem', color: '#A67C52', transform: 'rotate(-2deg)' }}>
          Almost there, {companyName}!
        </div>
        <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#94a3b8', letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: 4, display: 'inline-flex', alignItems: 'center', gap: 12 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <CheckCircle2 size={12} color="#A67C52" /> NIST CSF 2.0 Aligned
          </span>
        </div>
      </div>
    </div>
  );
}

const miniCaps = {
  fontSize: '0.68rem',
  fontWeight: 700,
  color: '#94a3b8',
  textTransform: 'uppercase',
  letterSpacing: '0.08em',
  marginBottom: 10,
};

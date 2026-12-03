import React from 'react';
import {
  ShieldCheck,
  LogOut,
  RotateCcw,
  Building2,
  Layers,
  Bot,
  Gauge,
  Wrench,
  CalendarRange,
  MailWarning,
  LifeBuoy,
  TrendingUp,
  ArrowRight,
} from 'lucide-react';

export const APP_STEPS = [
  { id: 'onboarding', label: 'Onboarding', stepNum: 1, icon: Building2 },
  { id: 'assets', label: 'Assets & Threats', stepNum: 2, icon: Layers },
  { id: 'shadow-ai', label: 'Shadow AI & Apps', stepNum: 3, icon: Bot },
  { id: 'dashboard', label: 'Risk Dashboard', stepNum: 4, icon: Gauge },
  { id: 'fixes', label: 'Top 5 Fixes', stepNum: 5, icon: Wrench },
  { id: 'roadmap', label: '6-Mo Roadmap', stepNum: 6, icon: CalendarRange },
  { id: 'phishing', label: 'Phishing Check', stepNum: 7, icon: MailWarning },
  { id: 'incident', label: 'Incident Guide', stepNum: 8, icon: LifeBuoy },
  { id: 'reassess', label: 'Re-Assessment', stepNum: 9, icon: TrendingUp },
];

export default function AppShell({
  user,
  workspaceData,
  activeTab,
  onSelectTab,
  onResetDemo,
  onLogout,
  children,
}) {
  const { workspace, metrics } = workspaceData;
  const currentStep = APP_STEPS.find((s) => s.id === activeTab) || APP_STEPS[0];

  return (
    <div
      style={{
        position: 'relative',
        zIndex: 1,
        width: '100%',
        maxWidth: '94vw',
        margin: '0 auto',
        padding: '16px 0 28px',
      }}
    >
      <div
        className="liquid-window"
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(230px, 255px) 1fr',
          minHeight: 'calc(100vh - 44px)',
          overflow: 'hidden',
        }}
      >
        <aside
          className="no-print app-sidebar-desktop"
          style={{
            background: 'rgba(255, 255, 255, 0.36)',
            borderRight: '1px solid rgba(255, 255, 255, 0.72)',
            padding: '22px 16px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 18,
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '4px 6px 18px' }}>
              <div
                className="glass-icon-3d"
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 12,
                  background: '#A67C52',
                }}
              >
                <ShieldCheck size={20} color="#fff" />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.98rem', color: '#0f172a', lineHeight: 1.1 }}>
                  CyberShield
                </div>
                <div style={{ fontSize: '0.72rem', color: '#64748b' }}>SME Security Kit</div>
              </div>
            </div>

            <nav style={{ display: 'grid', gap: 5 }}>
              {APP_STEPS.map((step) => {
                const Icon = step.icon;
                const active = activeTab === step.id;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => onSelectTab(step.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                      padding: '10px 14px',
                      borderRadius: 999,
                      border: active
                        ? '1px solid rgba(255, 255, 255, 0.6)'
                        : '1px solid transparent',
                      background: active
                        ? '#A67C52'
                        : 'transparent',
                      color: active ? '#ffffff' : '#334155',
                      fontSize: '0.84rem',
                      fontWeight: active ? 600 : 500,
                      cursor: 'pointer',
                      boxShadow: active
                        ? '0 8px 20px rgba(166, 124, 82, 0.25)'
                        : 'none',
                      transition: 'all 0.2s ease',
                      textAlign: 'left',
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
                      <Icon size={15} />
                      {step.label}
                    </span>
                    {!active && <ArrowRight size={13} color="#94a3b8" />}
                  </button>
                );
              })}
            </nav>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 6px 2px',
              borderTop: '1px solid rgba(255, 255, 255, 0.65)',
            }}
          >
            <button
              type="button"
              onClick={onResetDemo}
              title="Reset Sample Demo Data"
              style={circleIconBtn('#2563eb')}
            >
              <RotateCcw size={15} />
            </button>
            <span style={{ fontSize: '0.73rem', color: '#64748b', fontWeight: 500 }}>
              Step {currentStep.stepNum} of {APP_STEPS.length}
            </span>
            <button
              type="button"
              onClick={onLogout}
              title="Sign Out"
              style={circleIconBtn('#e11d48')}
            >
              <LogOut size={15} />
            </button>
          </div>
        </aside>

        <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          <header
            className="no-print"
            style={{
              padding: '18px 26px',
              borderBottom: '1px solid rgba(255, 255, 255, 0.72)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 12,
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <h1 style={{ fontSize: '1.22rem', fontWeight: 700, color: '#0f172a' }}>
                  {currentStep.label}
                </h1>
                {workspace.isSampleData && (
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 600,
                      padding: '3px 10px',
                      borderRadius: 999,
                      background: '#fef3c7',
                      border: '1px solid #fde68a',
                      color: '#92400e',
                    }}
                  >
                    Sample Demo Data
                  </span>
                )}
              </div>
              <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                {workspace.onboarding?.companyName || user?.companyName}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <div
                style={{
                  display: 'inline-flex',
                  padding: 4,
                  borderRadius: 999,
                  background: 'rgba(255,255,255,0.55)',
                  border: '1px solid rgba(255,255,255,0.85)',
                  gap: 4,
                }}
              >
                {[
                  { id: 'dashboard', label: 'Score' },
                  { id: 'fixes', label: 'Top 5 Fixes' },
                  { id: 'phishing', label: 'Phishing' },
                ].map((q) => (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => onSelectTab(q.id)}
                    style={{
                      padding: '5px 12px',
                      borderRadius: 999,
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      background: activeTab === q.id ? '#ffffff' : 'transparent',
                      color: activeTab === q.id ? '#0f172a' : '#64748b',
                      boxShadow: activeTab === q.id ? '0 3px 10px rgba(15,23,42,0.07)' : 'none',
                    }}
                  >
                    {q.label}
                  </button>
                ))}
              </div>

              <div
                style={{
                  padding: '6px 14px',
                  borderRadius: 999,
                  background: 'rgba(255, 255, 255, 0.85)',
                  border: '1px solid #ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 7,
                  fontSize: '0.84rem',
                  boxShadow: '0 4px 12px rgba(15,23,42,0.06)',
                }}
              >
                <span style={{ color: '#64748b', fontWeight: 500 }}>Score:</span>
                <strong className="mono" style={{ color: '#d97706' }}>
                  {metrics.summary.scoreBefore}
                </strong>
                <span style={{ color: '#94a3b8' }}>→</span>
                <strong className="mono" style={{ color: '#059669' }}>
                  {metrics.summary.scoreAfter}/100
                </strong>
              </div>
            </div>
          </header>

          <div
            className="no-print app-mobile-nav"
            style={{
              display: 'none',
              gap: 6,
              overflowX: 'auto',
              padding: '10px 16px',
              borderBottom: '1px solid rgba(255,255,255,0.65)',
            }}
          >
            {APP_STEPS.map((step) => (
              <button
                key={step.id}
                type="button"
                onClick={() => onSelectTab(step.id)}
                style={{
                  padding: '6px 12px',
                  borderRadius: 999,
                  border: 'none',
                  whiteSpace: 'nowrap',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  background:
                    activeTab === step.id
                      ? 'linear-gradient(135deg, #ff9684 0%, #f46b5c 100%)'
                      : 'rgba(255,255,255,0.6)',
                  color: activeTab === step.id ? '#fff' : '#334155',
                }}
              >
                {step.stepNum}. {step.label}
              </button>
            ))}
          </div>

          <div style={{ padding: '24px 26px', flex: 1 }}>{children}</div>
        </div>
      </div>

      <style>{`
        @media (max-width: 920px) {
          .liquid-window {
            grid-template-columns: 1fr !important;
          }
          .app-sidebar-desktop {
            display: none !important;
          }
          .app-mobile-nav {
            display: flex !important;
          }
        }
      `}</style>
    </div>
  );
}

function circleIconBtn(color) {
  return {
    width: 34,
    height: 34,
    borderRadius: '50%',
    border: '1px solid rgba(255,255,255,0.9)',
    background: 'rgba(255,255,255,0.75)',
    color,
    display: 'grid',
    placeItems: 'center',
    cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(15, 23, 42, 0.06)',
  };
}

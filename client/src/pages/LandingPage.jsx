import React, { useState } from 'react';
import { Plus, CheckCircle2, ArrowRight } from 'lucide-react';
import IndustryTrendChart from '../components/IndustryTrendChart.jsx';

const SCENARIOS = [
  { time: '9:15 AM', text: 'Staff clicks a fake GST suspension link' },
  { time: '11:40 AM', text: 'Sales pastes client emails into free AI' },
  { time: '2:10 PM', text: 'Vendor asks to change UPI ID urgently' },
  { time: '4:30 PM', text: 'Unknown login from another city' },
  { time: '6:05 PM', text: 'Shared password exposes cloud folder' },
];

const DIARY_NOTES = [
  {
    quote:
      '“We had no IT team and didn’t know where to start. Seeing our risks and fix costs in rupees made the whole plan feel calm and doable.”',
    author: 'Aarav, Retail & Cloud SME',
    rotate: '-1deg',
  },
  {
    quote:
      '“Our staff were pasting invoices into free AI tools without realizing it. The 1-page policy and scam checker sorted it out in one afternoon.”',
    author: 'Meera, Logistics Founder',
    rotate: '1deg',
  },
];

const FAQS = [
  {
    q: 'Do I need any technical knowledge to use CyberShield?',
    a: 'Not at all. Everything is written in everyday language—no security jargon—with all costs and savings shown in Indian Rupees (₹).',
  },
  {
    q: 'Is the security score an official industry certification?',
    a: 'No. It is CyberShield’s own assumption-based scoring model designed to help you compare risks and prioritize fixes—not an industry standard or a breach guarantee.',
  },
  {
    q: 'How does the phishing checker work?',
    a: 'It uses simple, transparent text rules (urgent wording, odd links, password/UPI requests) for staff awareness only. It is not AI detection.',
  },
  {
    q: 'How much does CyberShield cost for a small business?',
    a: 'Our proposed SME Starter tier is ₹0 (free) for your core score, heat map, 1-page AI policy, and scam checker, with SME Growth at ₹999/month.',
  },
];

export default function LandingPage({ onNavigateAuth, onQuickDemo }) {
  const [openFaq, setOpenFaq] = useState(0);
  const [waitlistEmail, setWaitlistEmail] = useState('');

  function handleWaitlistSubmit(e) {
    e.preventDefault();
    onNavigateAuth('register');
  }

  return (
    <div style={{ position: 'relative', zIndex: 1, paddingBottom: 80 }}>
      {/* ================= FLOATING PILL NAV BAR ================= */}
      <header
        style={{
          position: 'sticky',
          top: 16,
          zIndex: 40,
          width: 'calc(100% - 32px)',
          maxWidth: 1080,
          margin: '0 auto',
        }}
      >
        <nav
          style={{
            background: 'rgba(255, 255, 255, 0.7)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(231, 229, 228, 0.8)',
            borderRadius: 999,
            padding: '10px 12px 10px 18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 14,
            boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
          }}
        >
          {/* Circular Coral Logo with White Dot */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: '50%',
                background: '#FFB7B2',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <div style={{ width: 9, height: 9, borderRadius: '50%', background: '#ffffff' }} />
            </div>
            <span style={{ fontWeight: 600, fontSize: '1rem', color: '#292524' }}>
              CyberShield
            </span>
          </div>

          <div
            className="nav-links-desktop"
            style={{ display: 'flex', alignItems: 'center', gap: 24, fontSize: 14, fontWeight: 500 }}
          >
            <a href="#scenarios" style={navLink}>Scenarios</a>
            <a href="#preview" style={navLink}>Preview</a>
            <a href="#reports" style={navLink}>Industry Data</a>
            <a href="#pricing" style={navLink}>Pricing</a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              type="button"
              className="btn-glass-white"
              style={{ padding: '8px 16px', fontSize: 14 }}
              onClick={() => onNavigateAuth('login')}
            >
              Login
            </button>
            <button
              type="button"
              className="btn-glass-primary"
              style={{ padding: '8px 18px', fontSize: 14 }}
              onClick={() => onNavigateAuth('register')}
            >
              Register
            </button>
          </div>
        </nav>
      </header>

      {/* ================= CENTER-ALIGNED HERO ================= */}
      <section
        className="reveal-on-scroll"
        style={{
          maxWidth: 900,
          margin: '0 auto',
          padding: '72px 20px 56px',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            display: 'inline-block',
            padding: '6px 14px',
            borderRadius: 999,
            background: '#E8EFE8',
            color: '#292524',
            fontSize: '0.82rem',
            fontWeight: 500,
            marginBottom: 20,
          }}
        >
          BizFest 2.0 • Plain-language cyber safety for Indian SMEs
        </div>

        <h1
          style={{
            fontSize: 'clamp(3rem, 7vw, 4.5rem)',
            lineHeight: 1.05,
            fontWeight: 600,
            color: '#292524',
            marginBottom: 22,
          }}
        >
          Protect your growing business,{' '}
          <span className="font-cursive" style={{ fontSize: '1.18em', color: '#e17b75' }}>
            calmly.
          </span>
        </h1>

        <p
          style={{
            maxWidth: 500,
            margin: '0 auto 32px',
            fontSize: '1.08rem',
            color: '#78716C',
          }}
        >
          Spot your biggest digital risks, catch unmanaged AI sharing, and compare fix costs in{' '}
          <strong style={{ color: '#292524' }}>Indian Rupees (₹)</strong> against possible loss—all
          without a security team.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 12 }}>
          <button
            type="button"
            className="btn-glass-coral"
            onClick={() => onNavigateAuth('register')}
          >
            Start free checkup <ArrowRight size={16} />
          </button>
          <button type="button" className="btn-glass-white" onClick={onQuickDemo}>
            Try live SME demo (48 → 80)
          </button>
        </div>
      </section>

      {/* ================= HORIZONTAL SCENARIO SCROLL ================= */}
      <section id="scenarios" style={{ maxWidth: 1120, margin: '0 auto', padding: '20px 20px 56px' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <span style={{ fontSize: '0.82rem', color: '#78716C', fontWeight: 500 }}>
            Everyday moments in a connected small business
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            gap: 18,
            overflowX: 'auto',
            padding: '8px 4px 16px',
          }}
        >
          {SCENARIOS.map((item) => (
            <div key={item.time} className="scenario-card">
              <span style={{ fontSize: 14, color: '#a8a29e' }}>{item.time}</span>
              <div
                className="scenario-text"
                style={{
                  fontSize: 20,
                  lineHeight: 1.28,
                  fontWeight: 500,
                  color: '#292524',
                  transition: 'color 0.25s ease',
                }}
              >
                {item.text}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= APP EXPERIENCE PREVIEW (3-MOCKUP STACK) ================= */}
      <section
        id="preview"
        style={{
          maxWidth: 1080,
          margin: '0 auto',
          padding: '28px 20px 120px',
          textAlign: 'center',
        }}
      >
        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: 12 }}>
          Your digital living room for business safety
        </h2>
        <p style={{ color: '#78716C', maxWidth: 520, margin: '0 auto 48px' }}>
          One calm workspace connecting your score, Shadow AI check, Top-5 fixes in rupees, and
          scam response.
        </p>

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-start',
            gap: 24,
            flexWrap: 'wrap',
          }}
        >
          {/* Left Phone (280x580, 80% opacity, +48px Y, Sage #E8EFE8) */}
          <div
            style={{
              width: 280,
              height: 540,
              borderRadius: '3rem',
              background: '#E8EFE8',
              border: '6px solid #ffffff',
              boxShadow: '0 14px 36px rgba(0,0,0,0.06)',
              opacity: 0.85,
              transform: 'translateY(48px)',
              padding: 24,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              textAlign: 'left',
            }}
          >
            <div>
              <div style={{ fontSize: '0.78rem', color: '#78716C', fontWeight: 600 }}>
                TOP-5 FIX PLANNER
              </div>
              <h3 style={{ fontSize: '1.35rem', marginTop: 6 }}>Best value per ₹</h3>
            </div>
            <div style={{ display: 'grid', gap: 10 }}>
              {[
                { t: '1-page AI Policy', c: '₹8,000' },
                { t: '2-Step Login (MFA)', c: '₹12,000' },
                { t: 'Cloud Lockdown', c: '₹10,000' },
                { t: 'Offline Backups', c: '₹22,000' },
              ].map((f) => (
                <div
                  key={f.t}
                  style={{
                    background: '#ffffff',
                    padding: '12px 14px',
                    borderRadius: '1.2rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.88rem',
                    fontWeight: 500,
                  }}
                >
                  <span>{f.t}</span>
                  <span className="mono">{f.c}</span>
                </div>
              ))}
            </div>
            <div style={{ fontSize: '0.8rem', color: '#57534e' }}>
              Payback: <strong className="mono">~1.9 months</strong>
            </div>
          </div>

          {/* Center Phone (300x620, 100% opaque, Coral pulsing button) */}
          <div
            style={{
              width: 300,
              height: 580,
              borderRadius: '3.2rem',
              background: '#ffffff',
              border: '8px solid #f5f5f4',
              boxShadow: '0 24px 50px rgba(41, 37, 36, 0.1)',
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              textAlign: 'center',
              zIndex: 2,
            }}
          >
            <div>
              <div style={{ fontSize: '0.78rem', color: '#78716C', fontWeight: 600 }}>
                SAMPLE SME SCORE
              </div>
              <div className="mono" style={{ fontSize: '3.4rem', fontWeight: 700, marginTop: 14 }}>
                48 <span style={{ fontSize: '1.3rem', color: '#a8a29e' }}>→</span>{' '}
                <span style={{ color: '#292524' }}>80</span>
              </div>
              <div style={{ fontSize: '0.86rem', color: '#78716C', marginTop: 4 }}>
                out of 100 after roadmap
              </div>
            </div>

            <button
              type="button"
              onClick={onQuickDemo}
              style={{
                width: 140,
                height: 140,
                margin: '0 auto',
                borderRadius: '50%',
                border: 'none',
                background: '#FFB7B2',
                color: '#292524',
                fontFamily: 'var(--font-sans)',
                fontWeight: 600,
                fontSize: '1.05rem',
                cursor: 'pointer',
                animation: 'pulseSoft 3s ease-in-out infinite',
              }}
            >
              Open Demo
            </button>

            <div style={{ fontSize: '0.8rem', color: '#78716C' }}>
              Hypothetical sample SME data
            </div>
          </div>

          {/* Right Phone (280x580, 80% opacity, +96px Y, Lavender #EFEDF4) */}
          <div
            style={{
              width: 280,
              height: 540,
              borderRadius: '3rem',
              background: '#EFEDF4',
              border: '6px solid #ffffff',
              boxShadow: '0 14px 36px rgba(0,0,0,0.06)',
              opacity: 0.85,
              transform: 'translateY(96px)',
              padding: 24,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              textAlign: 'left',
            }}
          >
            <div>
              <div style={{ fontSize: '0.78rem', color: '#78716C', fontWeight: 600 }}>
                SCAM & SHADOW AI
              </div>
              <h3 style={{ fontSize: '1.35rem', marginTop: 6 }}>Staff safety tools</h3>
            </div>
            <div style={{ display: 'grid', gap: 12 }}>
              <div style={{ background: '#ffffff', padding: 14, borderRadius: '1.2rem' }}>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Phishing Checker</div>
                <div style={{ fontSize: '0.8rem', color: '#78716C', marginTop: 4 }}>
                  Transparent rule check for urgent links & UPI scams
                </div>
              </div>
              <div style={{ background: '#ffffff', padding: 14, borderRadius: '1.2rem' }}>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Incident Checklist</div>
                <div style={{ fontSize: '0.8rem', color: '#78716C', marginTop: 4 }}>
                  Detect → Contain → Recover → Communicate + 1930 helpline
                </div>
              </div>
            </div>
            <div style={{ fontSize: '0.8rem', color: '#57534e' }}>Awareness & decision support</div>
          </div>
        </div>
      </section>

      {/* ================= INDUSTRY DATA & PRICING ================= */}
      <section id="reports" style={{ maxWidth: 1040, margin: '0 auto', padding: '40px 20px' }}>
        <div style={{ textAlign: 'center', marginBottom: 30 }}>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', marginBottom: 8 }}>
            Why Indian SMEs are acting now
          </h2>
          <p style={{ color: '#78716C', margin: 0 }}>
            Cited from industry reports (TTBS & CyberMedia Research 2026; IBM Breach Reports)
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: 16,
            marginBottom: 24,
          }}
        >
          <StatTile bg="#E8EFE8" val="40%" title="Indian SMEs hit in 2 yrs" sub="Only 28% made structural fixes (TTBS & CMR 2026)" />
          <StatTile bg="#FFE4E1" val="19%" title="Phishing #1 entry point" sub="Top initial attack vector (IBM 2026)" />
          <StatTile bg="#EFEDF4" val="₹1.79 cr" title="Shadow AI added cost" sub="Only 42% had an AI-use policy (IBM 2025)" />
          <StatTile bg="#ffffff" val="236 days" title="Time to spot a breach" sub="India average without AI defense (IBM)" />
        </div>

        <IndustryTrendChart />
      </section>

      {/* ================= AFFORDABILITY & REVENUE TIERS ================= */}
      <section id="pricing" style={{ maxWidth: 1040, margin: '0 auto', padding: '40px 20px' }}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', marginBottom: 8 }}>
            Simple, affordable SME pricing
          </h2>
          <p style={{ color: '#78716C', margin: 0 }}>
            Proposed SaaS & partner revenue model (team assumptions)
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 20,
          }}
        >
          <PriceCard
            title="SME Starter"
            price="₹0"
            sub="Free forever"
            points={['Security score & 5×5 heat map', '1-page AI tool-use policy', 'Rule-based phishing checker']}
            onClick={() => onNavigateAuth('register')}
          />
          <PriceCard
            title="SME Growth"
            price="₹999"
            sub="per month (₹9,999 / yr)"
            highlight
            points={['Unlimited assets & Shadow AI', 'Top-5 fix planner & ₹ payback', '6-month NIST CSF 2.0 roadmap']}
            onClick={() => onNavigateAuth('register')}
          />
          <PriceCard
            title="Advisor & Partner"
            price="₹3,499"
            sub="per month + partner rev-share"
            points={['Multi-SME client dashboard', 'Board-ready ₹ risk reports', '15–20% partner referral share']}
            onClick={() => onNavigateAuth('register')}
          />
        </div>
      </section>

      {/* ================= DIARY ENTRY TESTIMONIALS ================= */}
      <section style={{ maxWidth: 960, margin: '0 auto', padding: '40px 20px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: 24,
          }}
        >
          {DIARY_NOTES.map((note) => (
            <div
              key={note.author}
              style={{
                background: '#ffffff',
                borderRadius: '2rem',
                padding: '30px',
                border: '1px solid #e7e5e4',
                boxShadow: '0 4px 20px -2px rgba(0,0,0,0.05)',
                transform: `rotate(${note.rotate})`,
              }}
            >
              <p style={{ fontSize: '1.05rem', color: '#292524', margin: '0 0 22px' }}>
                {note.quote}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 32, height: 1, background: '#a8a29e' }} />
                <span className="font-cursive" style={{ fontSize: 24, color: '#78716c' }}>
                  {note.author}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= INTERACTIVE FAQ ACCORDION ================= */}
      <section style={{ maxWidth: 760, margin: '0 auto', padding: '40px 20px' }}>
        <h2 style={{ fontSize: '2rem', textAlign: 'center', marginBottom: 24 }}>
          Common questions
        </h2>
        <div style={{ display: 'grid', gap: 12 }}>
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                style={{
                  background: '#ffffff',
                  borderRadius: 16,
                  border: '1px solid #f5f5f4',
                  boxShadow: '0 4px 20px -2px rgba(0,0,0,0.04)',
                  overflow: 'hidden',
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  style={{
                    width: '100%',
                    padding: 24,
                    background: 'transparent',
                    border: 'none',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 12,
                    textAlign: 'left',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 500,
                    fontSize: '1rem',
                    color: '#292524',
                    cursor: 'pointer',
                  }}
                >
                  <span>{item.q}</span>
                  <Plus
                    size={18}
                    color="#78716C"
                    style={{
                      flexShrink: 0,
                      transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                      transition: 'transform 0.35s ease',
                    }}
                  />
                </button>
                <div
                  style={{
                    maxHeight: isOpen ? 220 : 0,
                    overflow: 'hidden',
                    transition: 'max-height 0.5s ease-in-out',
                    padding: isOpen ? '0 24px 24px' : '0 24px',
                    color: '#78716C',
                    fontSize: '0.94rem',
                  }}
                >
                  {item.a}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= CONVERSION SECTION ================= */}
      <section style={{ maxWidth: 780, margin: '28px auto 0', padding: '20px' }}>
        <div
          style={{
            background: '#ffffff',
            borderRadius: '3rem',
            padding: '44px 28px',
            border: '1px solid #e7e5e4',
            boxShadow: '0 4px 20px -2px rgba(0,0,0,0.05)',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 14,
              background: '#292524',
              margin: '0 auto 18px',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#FFB7B2' }} />
          </div>

          <h2 style={{ fontSize: 'clamp(1.7rem, 3vw, 2.3rem)', marginBottom: 10 }}>
            Ready for a calmer security plan?
          </h2>
          <p style={{ color: '#78716C', maxWidth: 440, margin: '0 auto 24px' }}>
            Create your free SME workspace in seconds or explore the sample company right away.
          </p>

          <form
            onSubmit={handleWaitlistSubmit}
            style={{
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: 10,
              maxWidth: 460,
              margin: '0 auto 18px',
            }}
          >
            <input
              type="email"
              placeholder="owner@yourcompany.in"
              value={waitlistEmail}
              onChange={(e) => setWaitlistEmail(e.target.value)}
              style={{
                flex: 1,
                minWidth: 220,
                padding: '12px 18px',
                borderRadius: 999,
                border: '1px solid #e7e5e4',
                background: '#fafaf9',
                fontSize: '0.94rem',
                outline: 'none',
              }}
            />
            <button type="submit" className="btn-glass-primary">
              Get started
            </button>
          </form>

          <p style={{ fontSize: '0.78rem', color: '#78716C', margin: 0 }}>
            Sample figures are hypothetical. Scoring is assumption-based decision support—not a
            breach guarantee.
          </p>
        </div>
      </section>
    </div>
  );
}

function StatTile({ bg, val, title, sub }) {
  return (
    <div
      style={{
        background: bg,
        borderRadius: '2rem',
        padding: 22,
        border: '1px solid rgba(41,37,36,0.06)',
      }}
    >
      <div className="mono" style={{ fontSize: '2rem', fontWeight: 700, color: '#292524' }}>
        {val}
      </div>
      <div style={{ fontWeight: 600, fontSize: '0.98rem', margin: '4px 0 6px' }}>{title}</div>
      <div style={{ fontSize: '0.82rem', color: '#78716C' }}>{sub}</div>
    </div>
  );
}

function PriceCard({ title, price, sub, points, highlight, onClick }) {
  return (
    <div
      style={{
        background: highlight ? '#E8EFE8' : '#ffffff',
        borderRadius: '2rem',
        padding: 26,
        border: '1px solid #e7e5e4',
        boxShadow: '0 4px 20px -2px rgba(0,0,0,0.05)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <div>
        <div style={{ fontWeight: 600, fontSize: '1.1rem', marginBottom: 8 }}>{title}</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 16 }}>
          <span className="mono" style={{ fontSize: '2rem', fontWeight: 700 }}>{price}</span>
          <span style={{ fontSize: '0.84rem', color: '#78716C' }}>{sub}</span>
        </div>
        <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 22px', display: 'grid', gap: 9 }}>
          {points.map((pt) => (
            <li key={pt} style={{ display: 'flex', gap: 8, fontSize: '0.88rem', color: '#57534e' }}>
              <CheckCircle2 size={16} color="#292524" style={{ flexShrink: 0, marginTop: 3 }} />
              <span>{pt}</span>
            </li>
          ))}
        </ul>
      </div>
      <button
        type="button"
        className={highlight ? 'btn-glass-primary' : 'btn-glass-white'}
        style={{ width: '100%' }}
        onClick={onClick}
      >
        Choose {title}
      </button>
    </div>
  );
}

const navLink = {
  color: '#57534e',
  textDecoration: 'none',
  transition: 'color 0.2s',
};

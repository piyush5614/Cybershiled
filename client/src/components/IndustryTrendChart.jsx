import React, { useState } from 'react';

const IBM_TREND = [
  { year: '2023', costCr: 17.9, label: '₹17.9 cr' },
  { year: '2024', costCr: 19.5, label: '₹19.5 cr' },
  { year: '2025', costCr: 22.0, label: '₹22.0 cr' },
  { year: '2026', costCr: 25.5, label: '₹25.5 cr' },
];

export default function IndustryTrendChart() {
  const [hovered, setHovered] = useState(3);
  const maxVal = 28;

  return (
    <div
      style={{
        background: '#ffffff',
        borderRadius: '2rem',
        padding: '28px 30px',
        border: '1px solid #e7e5e4',
        boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: 12,
          flexWrap: 'wrap',
          marginBottom: 18,
        }}
      >
        <div>
          <span
            style={{
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: '#78716c',
            }}
          >
            Industry Reports • Trend Reference
          </span>
          <h3 style={{ fontSize: '1.2rem', marginTop: 4, color: '#292524' }}>
            Average data breach cost in India (2023–2026)
          </h3>
        </div>
        <span
          className="mono"
          style={{
            padding: '6px 14px',
            borderRadius: 999,
            background: '#FFE4E1',
            color: '#292524',
            fontWeight: 600,
            fontSize: '0.84rem',
          }}
        >
          {IBM_TREND[hovered].year}: {IBM_TREND[hovered].label}
        </span>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 18,
          alignItems: 'end',
          height: 175,
          padding: '16px 10px 8px',
          borderBottom: '1px solid #e7e5e4',
        }}
      >
        {IBM_TREND.map((item, idx) => {
          const pct = Math.round((item.costCr / maxVal) * 100);
          const isSelected = hovered === idx;
          return (
            <div
              key={item.year}
              onMouseEnter={() => setHovered(idx)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                height: '100%',
                justifyContent: 'flex-end',
                cursor: 'pointer',
              }}
            >
              <span
                className="mono"
                style={{
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  marginBottom: 8,
                  color: isSelected ? '#292524' : '#78716c',
                }}
              >
                {item.label}
              </span>
              <div
                style={{
                  width: '100%',
                  maxWidth: 72,
                  height: `${pct}%`,
                  borderRadius: '18px 18px 6px 6px',
                  background: isSelected ? '#FFB7B2' : '#E8EFE8',
                  transition: 'all 0.3s ease',
                }}
              />
            </div>
          );
        })}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 18,
          textAlign: 'center',
          marginTop: 8,
        }}
      >
        {IBM_TREND.map((item, idx) => (
          <span
            key={item.year}
            className="mono"
            style={{
              fontSize: '0.84rem',
              fontWeight: hovered === idx ? 700 : 500,
              color: hovered === idx ? '#292524' : '#78716c',
            }}
          >
            {item.year}
          </span>
        ))}
      </div>

      <p
        style={{
          margin: '16px 0 0',
          fontSize: '0.84rem',
          color: '#78716c',
          lineHeight: 1.55,
          padding: '12px 14px',
          borderRadius: '1rem',
          background: '#FDFCF8',
          border: '1px solid #f5f5f4',
        }}
      >
        <strong style={{ color: '#292524' }}>Important context:</strong> IBM India breach figures
        are an <strong>upper-bound reference</strong> because they include large enterprises—not a
        typical small-business loss. Inside CyberShield, you enter your own realistic SME estimates
        in INR.
      </p>
    </div>
  );
}

import React from 'react';

export default function AuroraBackground() {
  return (
    <>
      {/* Warm Paper Canvas + Floating Pastel Blobs */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          overflow: 'hidden',
          pointerEvents: 'none',
          background: '#FDFCF8',
        }}
      >
        {/* Top-left Misty Rose Blob (#FFE4E1 @ 60%) */}
        <div
          style={{
            position: 'absolute',
            top: '-8%',
            left: '-6%',
            width: '44vw',
            height: '44vw',
            maxWidth: 580,
            maxHeight: 580,
            borderRadius: '50%',
            background: '#FFE4E1',
            opacity: 0.6,
            filter: 'blur(90px)',
            animation: 'floatBlob 6s ease-in-out infinite',
          }}
        />

        {/* Top-right Lavender Blob (#E6E6FA @ 60%) */}
        <div
          style={{
            position: 'absolute',
            top: '6%',
            right: '-6%',
            width: '42vw',
            height: '42vw',
            maxWidth: 540,
            maxHeight: 540,
            borderRadius: '50%',
            background: '#E6E6FA',
            opacity: 0.6,
            filter: 'blur(90px)',
            animation: 'floatBlob 6s ease-in-out infinite 2s',
          }}
        />

        {/* Bottom Sage Accent Blob (#E8EFE8 @ 65%) */}
        <div
          style={{
            position: 'absolute',
            bottom: '-12%',
            left: '28%',
            width: '40vw',
            height: '40vw',
            maxWidth: 520,
            maxHeight: 520,
            borderRadius: '50%',
            background: '#E8EFE8',
            opacity: 0.65,
            filter: 'blur(95px)',
            animation: 'floatBlob 6s ease-in-out infinite 4s',
          }}
        />
      </div>

      {/* Persistent 35% Opacity SVG Fractal Noise Grain Overlay */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 50,
          pointerEvents: 'none',
          opacity: 0.35,
          mixBlendMode: 'overlay',
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </>
  );
}

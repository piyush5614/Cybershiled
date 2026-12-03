import React, { useState } from 'react';
import { ShieldCheck, ArrowLeft, Sparkles, Lock, Mail, Building2, User } from 'lucide-react';
import { api } from '../api/client.js';

export default function AuthPage({ initialMode = 'login', onBack, onAuthenticated }) {
  const [mode, setMode] = useState(initialMode);
  const [name, setName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res =
        mode === 'register'
          ? await api.register({ name, companyName, email, password })
          : await api.login({ email, password });
      onAuthenticated(res);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDemoLogin() {
    setError('');
    setLoading(true);
    try {
      const res = await api.demoLogin();
      onAuthenticated(res);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        position: 'relative',
        zIndex: 1,
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: '28px 18px',
      }}
    >
      <div style={{ width: '100%', maxWidth: 960 }}>
        <button
          type="button"
          className="btn-glass-secondary"
          style={{ marginBottom: 16 }}
          onClick={onBack}
        >
          <ArrowLeft size={15} /> Back to Overview
        </button>

        <div
          className="liquid-window animate-fade-up"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              padding: '34px 32px',
              background:
                'linear-gradient(155deg, rgba(224, 240, 255, 0.72) 0%, rgba(217, 247, 234, 0.56) 100%)',
              borderRight: '1px solid rgba(255, 255, 255, 0.78)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 24,
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
                <div
                  className="glass-icon-3d"
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 13,
                    background: 'linear-gradient(135deg, #4f8ef7 0%, #34d399 100%)',
                  }}
                >
                  <ShieldCheck size={22} color="#fff" />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '1.1rem', color: '#0f172a' }}>
                    CyberShield SME
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#475569' }}>
                    Plain-language business security
                  </div>
                </div>
              </div>

              <h2 style={{ fontSize: '1.65rem', lineHeight: 1.2, marginBottom: 12 }}>
                Enter your crystal-clear security workspace.
              </h2>
              <p style={{ fontSize: '0.92rem', color: '#334155', margin: 0 }}>
                Register a workspace to save your business assets, Shadow AI apps, and INR fix
                roadmap—or sign in to continue your security checkup.
              </p>
            </div>
          </div>

          <div style={{ padding: '34px 32px', background: 'rgba(255, 255, 255, 0.56)' }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 6,
                padding: 5,
                borderRadius: 999,
                background: 'rgba(226, 232, 240, 0.72)',
                border: '1px solid rgba(255,255,255,0.9)',
                marginBottom: 24,
              }}
            >
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError('');
                }}
                style={tabBtnStyle(mode === 'login')}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setError('');
                }}
                style={tabBtnStyle(mode === 'register')}
              >
                Register
              </button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 15 }}>
              {mode === 'register' && (
                <>
                  <Field
                    icon={User}
                    label="Your Full Name"
                    placeholder="e.g. Priya Sharma"
                    value={name}
                    onChange={setName}
                    required
                  />
                  <Field
                    icon={Building2}
                    label="Business / Company Name"
                    placeholder="e.g. Sharma Logistics Pvt. Ltd."
                    value={companyName}
                    onChange={setCompanyName}
                    required
                  />
                </>
              )}

              <Field
                icon={Mail}
                label="Business Email"
                type="email"
                placeholder="owner@yourcompany.in"
                value={email}
                onChange={setEmail}
                required
              />

              <Field
                icon={Lock}
                label="Password"
                type="password"
                placeholder="Minimum 6 characters"
                value={password}
                onChange={setPassword}
                required
              />

              {error && (
                <div
                  style={{
                    padding: '10px 14px',
                    borderRadius: 12,
                    background: '#ffe4e6',
                    border: '1px solid #fecdd3',
                    color: '#9f1239',
                    fontSize: '0.85rem',
                  }}
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="btn-glass-primary"
                style={{ width: '100%', marginTop: 6 }}
                disabled={loading}
              >
                {loading
                  ? 'Please wait...'
                  : mode === 'register'
                  ? 'Create Workspace & Continue'
                  : 'Sign In to Workspace'}
              </button>

              <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
                <button
                  type="button"
                  className="btn-glass-secondary"
                  style={{ padding: '7px 16px', fontSize: '0.8rem' }}
                  onClick={handleDemoLogin}
                  disabled={loading}
                >
                  <Sparkles size={13} color="#2563eb" /> Login as Demo User
                </button>
              </div>
            </form>

            <p style={{ marginTop: 18, fontSize: '0.78rem', color: '#64748b', textAlign: 'center' }}>
              Demo login: <span className="mono">demo@cybershield.in</span> /{' '}
              <span className="mono">ShieldDemo@2026</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ icon: Icon, label, type = 'text', placeholder, value, onChange, required }) {
  return (
    <label style={{ display: 'grid', gap: 6 }}>
      <span style={{ fontSize: '0.84rem', fontWeight: 600, color: '#334155' }}>{label}</span>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '10px 14px',
          borderRadius: 14,
          background: 'rgba(255, 255, 255, 0.85)',
          border: '1px solid rgba(148, 163, 184, 0.3)',
          boxShadow: 'inset 0 1px 2px rgba(15, 23, 42, 0.04)',
        }}
      >
        <Icon size={16} color="#64748b" />
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          style={{
            width: '100%',
            background: 'transparent',
            border: 'none',
            outline: 'none',
            color: '#0f172a',
            fontSize: '0.92rem',
            fontFamily: 'inherit',
          }}
        />
      </div>
    </label>
  );
}

function tabBtnStyle(active) {
  return {
    padding: '9px 14px',
    borderRadius: 999,
    border: 'none',
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: '0.88rem',
    color: active ? '#0f172a' : '#64748b',
    background: active ? '#ffffff' : 'transparent',
    boxShadow: active ? '0 4px 12px rgba(15, 23, 42, 0.08)' : 'none',
    transition: 'all 0.2s ease',
  };
}

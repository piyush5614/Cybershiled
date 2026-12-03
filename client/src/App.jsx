import React, { useEffect, useState } from 'react';
import AuroraBackground from './components/AuroraBackground.jsx';
import LandingPage from './pages/LandingPage.jsx';
import AuthPage from './pages/AuthPage.jsx';
import AppShell from './components/AppShell.jsx';
import OnboardingModule from './modules/OnboardingModule.jsx';
import AssetsThreatsModule from './modules/AssetsThreatsModule.jsx';
import ShadowAiModule from './modules/ShadowAiModule.jsx';
import RiskDashboardModule from './modules/RiskDashboardModule.jsx';
import FixPlannerModule from './modules/FixPlannerModule.jsx';
import RoadmapModule from './modules/RoadmapModule.jsx';
import PhishingCheckerModule from './modules/PhishingCheckerModule.jsx';
import IncidentGuideModule from './modules/IncidentGuideModule.jsx';
import ReassessmentModule from './modules/ReassessmentModule.jsx';
import { api, getStoredToken, setStoredToken } from './api/client.js';

export default function App() {
  const [view, setView] = useState('landing');
  const [authMode, setAuthMode] = useState('login');
  const [activeTab, setActiveTab] = useState('onboarding');
  const [user, setUser] = useState(null);
  const [workspaceData, setWorkspaceData] = useState(null);
  const [flaggedAlert, setFlaggedAlert] = useState(null);
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    const token = getStoredToken();
    if (!token) {
      setBooting(false);
      return;
    }
    Promise.all([api.me(), api.getWorkspace()])
      .then(([meRes, wsRes]) => {
        setUser(meRes.user);
        setWorkspaceData(wsRes);
        setActiveTab(wsRes.workspace.onboarding?.completed ? 'dashboard' : 'onboarding');
        setView('app');
      })
      .catch(() => {
        setStoredToken(null);
      })
      .finally(() => setBooting(false));
  }, []);

  async function handleAuthenticated({ token, user: authUser }) {
    setStoredToken(token);
    setUser(authUser);
    const wsRes = await api.getWorkspace();
    setWorkspaceData(wsRes);
    setActiveTab(wsRes.workspace.onboarding?.completed ? 'dashboard' : 'onboarding');
    setView('app');
  }

  async function handleQuickDemo() {
    try {
      const res = await api.demoLogin();
      await handleAuthenticated(res);
    } catch {
      setAuthMode('login');
      setView('auth');
    }
  }

  async function handleLogout() {
    try {
      await api.logout();
    } catch {
      // Ignore network errors on logout
    }
    setStoredToken(null);
    setUser(null);
    setWorkspaceData(null);
    setView('landing');
  }

  async function handleResetDemo() {
    const wsRes = await api.resetDemo();
    setWorkspaceData(wsRes);
    setActiveTab('dashboard');
  }

  if (booting) {
    return (
      <>
        <AuroraBackground />
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            minHeight: '100vh',
            display: 'grid',
            placeItems: 'center',
            color: '#475569',
          }}
        >
          Loading CyberShield SME...
        </div>
      </>
    );
  }

  return (
    <>
      <AuroraBackground />
      {view === 'landing' && (
        <LandingPage
          onNavigateAuth={(mode) => {
            setAuthMode(mode);
            setView('auth');
          }}
          onQuickDemo={handleQuickDemo}
        />
      )}

      {view === 'auth' && (
        <AuthPage
          initialMode={authMode}
          onBack={() => setView('landing')}
          onAuthenticated={handleAuthenticated}
        />
      )}

      {view === 'app' && workspaceData && (
        <AppShell
          user={user}
          workspaceData={workspaceData}
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          onResetDemo={handleResetDemo}
          onLogout={handleLogout}
        >
          {activeTab === 'onboarding' && (
            <OnboardingModule
              workspace={workspaceData.workspace}
              onWorkspaceUpdate={setWorkspaceData}
              onNext={() => setActiveTab('dashboard')}
            />
          )}

          {activeTab === 'assets' && (
            <AssetsThreatsModule
              workspace={workspaceData.workspace}
              metrics={workspaceData.metrics}
              onWorkspaceUpdate={setWorkspaceData}
              onNext={() => setActiveTab('shadow-ai')}
            />
          )}

          {activeTab === 'shadow-ai' && (
            <ShadowAiModule
              workspace={workspaceData.workspace}
              metrics={workspaceData.metrics}
              onWorkspaceUpdate={setWorkspaceData}
              onNext={() => setActiveTab('dashboard')}
            />
          )}

          {activeTab === 'dashboard' && (
            <RiskDashboardModule
              workspace={workspaceData.workspace}
              metrics={workspaceData.metrics}
              onNext={() => setActiveTab('fixes')}
            />
          )}

          {activeTab === 'fixes' && (
            <FixPlannerModule
              metrics={workspaceData.metrics}
              onWorkspaceUpdate={setWorkspaceData}
              onNext={() => setActiveTab('roadmap')}
            />
          )}

          {activeTab === 'roadmap' && (
            <RoadmapModule
              workspace={workspaceData.workspace}
              onWorkspaceUpdate={setWorkspaceData}
              onNext={() => setActiveTab('phishing')}
            />
          )}

          {activeTab === 'phishing' && (
            <PhishingCheckerModule
              workspace={workspaceData.workspace}
              onWorkspaceUpdate={setWorkspaceData}
              onFlaggedAlert={setFlaggedAlert}
              onNext={() => setActiveTab('incident')}
            />
          )}

          {activeTab === 'incident' && (
            <IncidentGuideModule
              workspace={workspaceData.workspace}
              onWorkspaceUpdate={setWorkspaceData}
              flaggedAlert={flaggedAlert}
              onNext={() => setActiveTab('reassess')}
            />
          )}

          {activeTab === 'reassess' && (
            <ReassessmentModule
              workspace={workspaceData.workspace}
              metrics={workspaceData.metrics}
              onWorkspaceUpdate={setWorkspaceData}
            />
          )}
        </AppShell>
      )}
    </>
  );
}

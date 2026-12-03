import { Router } from 'express';
import crypto from 'node:crypto';
import { loadDb, saveDb } from '../store.js';
import { computeWorkspaceMetrics } from '../scoring.js';
import { createDefaultWorkspace } from '../seed.js';

const router = Router();

function requireAuth(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ error: 'Please log in to access your workspace.' });
  }
  next();
}

function getWorkspace(user) {
  const db = loadDb();
  if (!db.workspaces[user.id]) {
    db.workspaces[user.id] = createDefaultWorkspace(user.companyName);
    saveDb(db);
  }
  return { db, workspace: db.workspaces[user.id] };
}

function sendWorkspace(res, workspace) {
  const metrics = computeWorkspaceMetrics(workspace);
  return res.json({
    workspace,
    metrics,
  });
}

router.use(requireAuth);

router.get('/', (req, res) => {
  const { workspace } = getWorkspace(req.user);
  return sendWorkspace(res, workspace);
});

router.put('/onboarding', (req, res) => {
  const { db, workspace } = getWorkspace(req.user);
  const { companyName, industry, employeeCount, monthlyRevenueBand, primaryConcern, completed } =
    req.body || {};

  workspace.onboarding = {
    ...workspace.onboarding,
    ...(companyName !== undefined ? { companyName: String(companyName).trim() } : {}),
    ...(industry !== undefined ? { industry: String(industry).trim() } : {}),
    ...(employeeCount !== undefined ? { employeeCount: String(employeeCount).trim() } : {}),
    ...(monthlyRevenueBand !== undefined
      ? { monthlyRevenueBand: String(monthlyRevenueBand).trim() }
      : {}),
    ...(primaryConcern !== undefined ? { primaryConcern: String(primaryConcern).trim() } : {}),
    ...(completed !== undefined ? { completed: Boolean(completed) } : {}),
  };

  saveDb(db);
  return sendWorkspace(res, workspace);
});

// Assets CRUD
router.post('/assets', (req, res) => {
  const { db, workspace } = getWorkspace(req.user);
  const { name, category, criticality, notes } = req.body || {};
  if (!name || !String(name).trim()) {
    return res.status(400).json({ error: 'Asset name is required.' });
  }
  const newAsset = {
    id: `asset-${crypto.randomUUID().slice(0, 6)}`,
    name: String(name).trim(),
    category: String(category || 'Cloud & Web').trim(),
    criticality: String(criticality || 'High').trim(),
    notes: String(notes || '').trim(),
  };
  workspace.assets.push(newAsset);
  saveDb(db);
  return sendWorkspace(res, workspace);
});

router.delete('/assets/:id', (req, res) => {
  const { db, workspace } = getWorkspace(req.user);
  workspace.assets = workspace.assets.filter((a) => a.id !== req.params.id);
  saveDb(db);
  return sendWorkspace(res, workspace);
});

// Threats CRUD
router.post('/threats', (req, res) => {
  const { db, workspace } = getWorkspace(req.user);
  const {
    title,
    category,
    plainDescription,
    assetId,
    likelihood,
    impact,
    controlEffectiveness,
    estimatedLossInr,
    fixTitle,
    fixCostInr,
  } = req.body || {};

  if (!title || !String(title).trim()) {
    return res.status(400).json({ error: 'Threat title is required.' });
  }

  const threatId = `risk-${crypto.randomUUID().slice(0, 6)}`;
  const newThreat = {
    id: threatId,
    title: String(title).trim(),
    category: String(category || 'General Risk').trim(),
    plainDescription: String(plainDescription || 'Added from risk assessment.').trim(),
    assetId: assetId || workspace.assets[0]?.id || null,
    likelihood: Math.max(1, Math.min(5, Math.round(Number(likelihood) || 3))),
    impact: Math.max(1, Math.min(5, Math.round(Number(impact) || 4))),
    controlEffectiveness: Math.max(0, Math.min(0.9, Number(controlEffectiveness) || 0)),
    estimatedLossInr: Math.max(10000, Number(estimatedLossInr) || 300000),
    source: 'custom',
  };
  workspace.threats.push(newThreat);

  // Add a matching practical fix so Fix Planner stays synchronized
  const fixId = `fix-${crypto.randomUUID().slice(0, 6)}`;
  workspace.fixes.push({
    id: fixId,
    threatId,
    title: String(fixTitle || `Mitigate ${newThreat.title}`).trim(),
    plainAction: 'Apply basic access controls, monitoring, and staff guidance for this risk.',
    costInr: Math.max(1000, Number(fixCostInr) || 12000),
    targetControl: 0.7,
    effort: 'Low–Medium (2 weeks)',
    nistFunction: 'Protect',
    roadmapMonth: 'Months 1–2',
  });
  workspace.selectedFixIds.push(fixId);

  saveDb(db);
  return sendWorkspace(res, workspace);
});

router.patch('/threats/:id', (req, res) => {
  const { db, workspace } = getWorkspace(req.user);
  const threat = workspace.threats.find((t) => t.id === req.params.id);
  if (!threat) {
    return res.status(404).json({ error: 'Threat not found.' });
  }
  const { likelihood, impact, controlEffectiveness, estimatedLossInr } = req.body || {};
  if (likelihood !== undefined) {
    threat.likelihood = Math.max(1, Math.min(5, Math.round(Number(likelihood))));
  }
  if (impact !== undefined) {
    threat.impact = Math.max(1, Math.min(5, Math.round(Number(impact))));
  }
  if (controlEffectiveness !== undefined) {
    threat.controlEffectiveness = Math.max(0, Math.min(0.9, Number(controlEffectiveness)));
  }
  if (estimatedLossInr !== undefined) {
    threat.estimatedLossInr = Math.max(0, Number(estimatedLossInr));
  }
  saveDb(db);
  return sendWorkspace(res, workspace);
});

router.delete('/threats/:id', (req, res) => {
  const { db, workspace } = getWorkspace(req.user);
  workspace.threats = workspace.threats.filter((t) => t.id !== req.params.id);
  const removedFixIds = new Set(
    workspace.fixes.filter((f) => f.threatId === req.params.id).map((f) => f.id)
  );
  workspace.fixes = workspace.fixes.filter((f) => f.threatId !== req.params.id);
  workspace.selectedFixIds = workspace.selectedFixIds.filter((id) => !removedFixIds.has(id));
  saveDb(db);
  return sendWorkspace(res, workspace);
});

// Shadow AI & App Inventory -> dynamically feeds Threat Register & Score
router.post('/shadow-ai', (req, res) => {
  const { db, workspace } = getWorkspace(req.user);
  const { toolName, category, dataShared, approved, usersCount, notes } = req.body || {};
  if (!toolName || !String(toolName).trim()) {
    return res.status(400).json({ error: 'Tool or app name is required.' });
  }

  const isApproved = Boolean(approved);
  const sensitiveData = /customer|bank|gst|invoice|password|salary|contract|pii/i.test(
    String(dataShared || '')
  );
  const riskLevel = isApproved ? 'Low' : sensitiveData ? 'High' : 'Medium';

  let linkedThreatId = null;
  if (!isApproved) {
    linkedThreatId = `risk-ai-${crypto.randomUUID().slice(0, 6)}`;
    const likelihood = sensitiveData ? 4 : 3;
    const impact = sensitiveData ? 4 : 3;
    workspace.threats.push({
      id: linkedThreatId,
      title: `Unapproved ${String(toolName).trim()} (${dataShared || 'business data'})`,
      category: 'Shadow AI & Apps',
      plainDescription: `Staff (${Number(usersCount) || 5} users) share "${dataShared || 'work info'}" into an unapproved tool.`,
      assetId: 'asset-data',
      likelihood,
      impact,
      controlEffectiveness: 0,
      estimatedLossInr: sensitiveData ? 350000 : 180000,
      source: 'shadow-ai',
    });

    const fixId = `fix-ai-${crypto.randomUUID().slice(0, 6)}`;
    workspace.fixes.push({
      id: fixId,
      threatId: linkedThreatId,
      title: `Replace or lock down ${String(toolName).trim()}`,
      plainAction:
        'Move staff to an approved workspace with data-privacy opt-out and block sensitive uploads.',
      costInr: 6000,
      targetControl: 0.7,
      effort: 'Low (3–5 days)',
      nistFunction: 'Govern',
      roadmapMonth: 'Month 1',
    });
    workspace.selectedFixIds.push(fixId);
  }

  workspace.shadowApps.push({
    id: `app-${crypto.randomUUID().slice(0, 6)}`,
    toolName: String(toolName).trim(),
    category: String(category || 'Generative AI').trim(),
    dataShared: String(dataShared || 'General text').trim(),
    approved: isApproved,
    usersCount: Math.max(1, Math.round(Number(usersCount) || 1)),
    riskLevel,
    linkedThreatId,
    notes: String(notes || '').trim(),
  });

  saveDb(db);
  return sendWorkspace(res, workspace);
});

router.delete('/shadow-ai/:id', (req, res) => {
  const { db, workspace } = getWorkspace(req.user);
  const target = workspace.shadowApps.find((a) => a.id === req.params.id);
  workspace.shadowApps = workspace.shadowApps.filter((a) => a.id !== req.params.id);

  if (target?.linkedThreatId && target.linkedThreatId !== 'risk-shadow-ai') {
    workspace.threats = workspace.threats.filter((t) => t.id !== target.linkedThreatId);
    const removedFixIds = new Set(
      workspace.fixes.filter((f) => f.threatId === target.linkedThreatId).map((f) => f.id)
    );
    workspace.fixes = workspace.fixes.filter((f) => f.threatId !== target.linkedThreatId);
    workspace.selectedFixIds = workspace.selectedFixIds.filter((id) => !removedFixIds.has(id));
  }

  saveDb(db);
  return sendWorkspace(res, workspace);
});

// Fix Planner selection & cost edit
router.post('/fixes/:id/toggle', (req, res) => {
  const { db, workspace } = getWorkspace(req.user);
  const fixId = req.params.id;
  if (!workspace.fixes.some((f) => f.id === fixId)) {
    return res.status(404).json({ error: 'Fix not found.' });
  }
  const exists = workspace.selectedFixIds.includes(fixId);
  workspace.selectedFixIds = exists
    ? workspace.selectedFixIds.filter((id) => id !== fixId)
    : [...workspace.selectedFixIds, fixId];
  saveDb(db);
  return sendWorkspace(res, workspace);
});

router.patch('/fixes/:id', (req, res) => {
  const { db, workspace } = getWorkspace(req.user);
  const fix = workspace.fixes.find((f) => f.id === req.params.id);
  if (!fix) {
    return res.status(404).json({ error: 'Fix not found.' });
  }
  const { costInr } = req.body || {};
  if (costInr !== undefined) {
    fix.costInr = Math.max(500, Number(costInr));
  }
  saveDb(db);
  return sendWorkspace(res, workspace);
});

// Roadmap completion toggle
router.post('/roadmap/:id/toggle', (req, res) => {
  const { db, workspace } = getWorkspace(req.user);
  const item = workspace.roadmap.find((r) => r.id === req.params.id);
  if (!item) {
    return res.status(404).json({ error: 'Roadmap step not found.' });
  }
  item.completed = !item.completed;
  saveDb(db);
  return sendWorkspace(res, workspace);
});

// Incident Response checklist toggle
router.post('/incident/:id/toggle', (req, res) => {
  const { db, workspace } = getWorkspace(req.user);
  const item = workspace.incidentChecklist.find((i) => i.id === req.params.id);
  if (!item) {
    return res.status(404).json({ error: 'Checklist step not found.' });
  }
  item.done = !item.done;
  saveDb(db);
  return sendWorkspace(res, workspace);
});

// Re-assessment snapshot
router.post('/reassessment', (req, res) => {
  const { db, workspace } = getWorkspace(req.user);
  const { notes } = req.body || {};
  workspace.reassessment = {
    lastReviewedAt: new Date().toISOString(),
    notes: String(notes || '').trim(),
  };
  saveDb(db);
  return sendWorkspace(res, workspace);
});

// Reset to exact sample demo data
router.post('/reset-demo', (req, res) => {
  const { db } = getWorkspace(req.user);
  db.workspaces[req.user.id] = createDefaultWorkspace(req.user.companyName);
  saveDb(db);
  return sendWorkspace(res, db.workspaces[req.user.id]);
});

// 6-Question Quick Checkup -> Auto-generates Assets, Threats, Shadow AI & Fixes
router.post('/quick-checkup', (req, res) => {
  const { db, workspace } = getWorkspace(req.user);
  const {
    companyName,
    industry,
    employeeCount,
    hasWebsiteOrPortal = true,
    storesCustomerData = true,
    staffUseFreeAi = true,
    hasTwoStepLogin = 'some', // 'no' | 'some' | 'all'
    hasOfflineBackups = 'no', // 'no' | 'sometimes' | 'yes'
    estimatedLossInr = 350000,
  } = req.body || {};

  const lossBase = Math.max(50000, Number(estimatedLossInr) || 350000);
  const mfaControl = hasTwoStepLogin === 'all' ? 0.7 : hasTwoStepLogin === 'some' ? 0.3 : 0;
  const backupControl = hasOfflineBackups === 'yes' ? 0.7 : hasOfflineBackups === 'sometimes' ? 0.3 : 0;

  const assets = [
    {
      id: 'asset-email',
      name: 'Business Email & Admin Accounts',
      category: 'Identity & Email',
      criticality: 'Critical',
      notes: 'Primary login for billing, banking, and team communication',
    },
    {
      id: 'asset-laptops',
      name: 'Staff Laptops & Mobile Devices',
      category: 'Devices',
      criticality: 'High',
      notes: 'Used daily for cloud apps, WhatsApp, and office work',
    },
  ];
  if (hasWebsiteOrPortal) {
    assets.push({
      id: 'asset-web',
      name: 'Company Website & Online Portal',
      category: 'Cloud & Web',
      criticality: 'High',
      notes: 'Public storefront / customer portal',
    });
  }
  if (storesCustomerData) {
    assets.push({
      id: 'asset-data',
      name: 'Customer & GST Billing Records',
      category: 'Data',
      criticality: 'Critical',
      notes: 'Customer contact details, invoices, and vendor records',
    });
  }

  const threats = [
    {
      id: 'risk-phishing',
      title: 'Phishing-led account takeover',
      category: 'Phishing & Identity',
      plainDescription: 'Fake emails or WhatsApp links trick staff into sharing email or banking passwords.',
      assetId: 'asset-email',
      likelihood: hasTwoStepLogin === 'all' ? 2 : 4,
      impact: 5,
      controlEffectiveness: mfaControl,
      estimatedLossInr: lossBase,
      source: 'checkup',
    },
    {
      id: 'risk-ransomware',
      title: 'Ransomware',
      category: 'Malware & Disruption',
      plainDescription: 'Malicious files lock laptops or billing records, halting daily operations.',
      assetId: 'asset-laptops',
      likelihood: 3,
      impact: 5,
      controlEffectiveness: backupControl,
      estimatedLossInr: Math.round(lossBase * 1.4),
      source: 'checkup',
    },
  ];

  const fixes = [
    {
      id: 'fix-mfa-phishing',
      threatId: 'risk-phishing',
      title: 'Turn on 2-Step Verification (MFA) & Password Manager',
      plainAction: 'Require app-based 2-step login for email, cloud, and banking plus a team password manager.',
      costInr: 12000,
      targetControl: 0.7,
      effort: 'Low (1–2 weeks)',
      nistFunction: 'Protect',
      roadmapMonth: 'Months 1–2',
    },
    {
      id: 'fix-backups-patching',
      threatId: 'risk-ransomware',
      title: 'Automated Offline Backups + Monthly Restore Drill',
      plainAction: 'Set up encrypted daily backups separate from main laptops and test one restore.',
      costInr: 22000,
      targetControl: 0.7,
      effort: 'Low–Medium (3 weeks)',
      nistFunction: 'Protect & Recover',
      roadmapMonth: 'Months 2–3',
    },
  ];

  if (hasWebsiteOrPortal) {
    threats.push({
      id: 'risk-cloud',
      title: 'Cloud misconfiguration',
      category: 'Cloud Security',
      plainDescription: 'Public links or shared admin logins expose website or cloud files.',
      assetId: 'asset-web',
      likelihood: 3,
      impact: 4,
      controlEffectiveness: 0.3,
      estimatedLossInr: Math.round(lossBase * 0.8),
      source: 'checkup',
    });
    fixes.push({
      id: 'fix-cloud-hardening',
      threatId: 'risk-cloud',
      title: 'Cloud Access & Sharing Lockdown Checklist',
      plainAction: 'Close public links, enforce least-privilege admin roles, and enable login alerts.',
      costInr: 10000,
      targetControl: 0.7,
      effort: 'Low–Medium (2 weeks)',
      nistFunction: 'Protect',
      roadmapMonth: 'Months 1–2',
    });
  }

  const shadowApps = [];
  if (staffUseFreeAi) {
    threats.push({
      id: 'risk-shadow-ai',
      title: 'Shadow AI data leak',
      category: 'Shadow AI & Apps',
      plainDescription: 'Staff paste customer lists or invoices into unapproved free AI tools.',
      assetId: storesCustomerData ? 'asset-data' : 'asset-email',
      likelihood: 4,
      impact: 4,
      controlEffectiveness: 0,
      estimatedLossInr: lossBase,
      source: 'shadow-ai',
    });
    fixes.push({
      id: 'fix-shadow-ai-policy',
      threatId: 'risk-shadow-ai',
      title: 'Adopt 1-page AI & App Use Policy + Safe Workspace',
      plainAction: 'Ban pasting customer/financial data into public AI tools and enable business privacy mode.',
      costInr: 8000,
      targetControl: 0.7,
      effort: 'Low (1 week)',
      nistFunction: 'Govern',
      roadmapMonth: 'Month 1',
    });
    shadowApps.push({
      id: 'app-chatgpt-free',
      toolName: 'Free Public AI Chatbot',
      category: 'Generative AI',
      dataShared: 'Customer Emails & Sales Sheets',
      approved: false,
      usersCount: 10,
      riskLevel: 'High',
      linkedThreatId: 'risk-shadow-ai',
      notes: 'Auto-detected from your Quick Checkup.',
    });
  }

  workspace.isSampleData = false;
  workspace.onboarding = {
    ...workspace.onboarding,
    companyName: String(companyName || workspace.onboarding.companyName).trim(),
    industry: String(industry || workspace.onboarding.industry).trim(),
    employeeCount: String(employeeCount || workspace.onboarding.employeeCount).trim(),
    completed: true,
  };
  workspace.assets = assets;
  workspace.threats = threats;
  workspace.shadowApps = shadowApps;
  workspace.fixes = fixes;
  workspace.selectedFixIds = fixes.map((f) => f.id);

  saveDb(db);
  return sendWorkspace(res, workspace);
});

export default router;

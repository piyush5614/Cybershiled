export function buildPersonalizedWorkspace({
  companyName = 'My Business',
  websiteUrl = '',
  industry = 'Retail & E-Commerce Services',
  employeeCount = '11–25 staff',
  toolsUsed = ['Business Email', 'Online Payments / UPI', 'Staff Laptops'],
  hasWebsiteOrPortal = true,
  storesCustomerData = true,
  staffUseFreeAi = true,
  hasTwoStepLogin = 'some', // 'no' | 'some' | 'all'
  hasOfflineBackups = 'no', // 'no' | 'sometimes' | 'yes'
  usesSharedPasswords = true,
  estimatedLossInr = 350000,
}) {
  const cleanWebsite = String(websiteUrl || '').trim();
  const hasSite = Boolean(hasWebsiteOrPortal || cleanWebsite);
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
      notes: `Used daily by ${employeeCount} for cloud apps and messaging`,
    },
  ];

  if (hasSite) {
    assets.push({
      id: 'asset-web',
      name: cleanWebsite ? `Website (${cleanWebsite})` : 'Company Website & Online Portal',
      category: 'Cloud & Web',
      criticality: 'High',
      notes: cleanWebsite ? `Public business site: ${cleanWebsite}` : 'Public storefront / customer portal',
    });
  }

  if (storesCustomerData) {
    assets.push({
      id: 'asset-data',
      name: 'Customer & GST Billing Records',
      category: 'Data',
      criticality: 'Critical',
      notes: 'Customer phone numbers, invoices, and vendor records',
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
      source: 'personalized',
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
      source: 'personalized',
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

  if (hasSite) {
    threats.push({
      id: 'risk-cloud',
      title: 'Website & cloud misconfiguration',
      category: 'Cloud Security',
      plainDescription: 'Public links or shared admin logins expose website or cloud files.',
      assetId: 'asset-web',
      likelihood: 3,
      impact: 4,
      controlEffectiveness: usesSharedPasswords ? 0 : 0.3,
      estimatedLossInr: Math.round(lossBase * 0.8),
      source: 'personalized',
    });
    fixes.push({
      id: 'fix-cloud-hardening',
      threatId: 'risk-cloud',
      title: 'Website & Cloud Access Lockdown Checklist',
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
      notes: 'Auto-flagged from your company security checkup.',
    });
  }

  return {
    isSampleData: false,
    onboarding: {
      completed: true,
      companyName: String(companyName).trim(),
      websiteUrl: cleanWebsite,
      industry,
      employeeCount,
      toolsUsed,
      monthlyRevenueBand: '₹15–50 lakh / month',
      primaryConcern: 'Personalized from your registration security checkup',
    },
    assets,
    threats,
    shadowApps,
    fixes,
    selectedFixIds: fixes.map((f) => f.id),
    roadmap: [
      {
        id: 'rm-1',
        phase: 'Month 1',
        nist: ['Govern', 'Identify'],
        title: 'Assign Owner & Map What Matters',
        actions: [
          'Name one security point-person (owner or operations lead)',
          'Confirm laptops, email, website & customer data',
          'Adopt the 1-page AI/app tool-use policy',
        ],
        costBand: 'Low (team assumption)',
        completed: false,
      },
      {
        id: 'rm-2',
        phase: 'Months 1–2',
        nist: ['Protect'],
        title: 'Lock Down Logins & Cloud Settings',
        actions: [
          'Enable 2-step login (MFA) on email, cloud admin, and banking',
          'Replace shared/weak passwords with a team password manager',
          'Review website & cloud sharing links',
        ],
        costBand: 'Low to medium (team assumption)',
        completed: false,
      },
      {
        id: 'rm-3',
        phase: 'Months 2–3',
        nist: ['Protect'],
        title: 'Backups, Updates & Staff Awareness',
        actions: [
          'Set up automated offline/cloud backups & test restoring 1 folder',
          'Turn on automatic OS & browser updates on staff laptops',
          'Run a 20-minute staff session using the Scam Checker',
        ],
        costBand: 'Low to medium (team assumption)',
        completed: false,
      },
      {
        id: 'rm-4',
        phase: 'Months 3–4',
        nist: ['Detect'],
        title: 'Spot Suspicious Logins & Review Vendors',
        actions: [
          'Turn on login alerts for new devices',
          'Audit external vendor/freelancer accounts',
        ],
        costBand: 'Medium (team assumption)',
        completed: false,
      },
      {
        id: 'rm-5',
        phase: 'Months 4–5',
        nist: ['Respond', 'Recover'],
        title: 'Practise Your Incident Plan',
        actions: [
          'Run a 30-minute drill for a fake phishing takeover',
          'Confirm emergency contacts (IT lead, bank fraud desk, 1930)',
        ],
        costBand: 'Low (team assumption)',
        completed: false,
      },
      {
        id: 'rm-6',
        phase: 'Month 6',
        nist: ['Govern', 'Identify'],
        title: 'Re-Assess & Verify Progress',
        actions: [
          'Re-run CyberShield assessment to compare Before vs After score',
          'Schedule an affordable external security check',
        ],
        costBand: 'Medium (team assumption)',
        completed: false,
      },
    ],
    incidentChecklist: [
      {
        id: 'inc-1',
        stage: 'Detect',
        title: 'Verify what happened without panic',
        detail: 'Check if any staff clicked the link, entered a password, or saw unexpected sign-in alerts.',
        done: false,
      },
      {
        id: 'inc-2',
        stage: 'Detect',
        title: 'Capture evidence',
        detail: 'Take screenshots of the suspicious message, sender address, and login activity before deleting.',
        done: false,
      },
      {
        id: 'inc-3',
        stage: 'Contain',
        title: 'Lock compromised accounts immediately',
        detail: 'Sign out all active sessions, reset passwords from a clean device, and verify 2-step login.',
        done: false,
      },
      {
        id: 'inc-4',
        stage: 'Contain',
        title: 'Alert bank & freeze suspicious transfers',
        detail: 'If payment details or UPI/bank logins were exposed, call your bank and India Cyber Crime Helpline 1930.',
        done: false,
      },
      {
        id: 'inc-5',
        stage: 'Recover',
        title: 'Restore clean access & scan devices',
        detail: 'Check email forwarding rules, update software, and restore files from clean backups if needed.',
        done: false,
      },
      {
        id: 'inc-6',
        stage: 'Communicate',
        title: 'Notify staff, partners & customers transparently',
        detail: 'Warn team internally first; if customer data or email was misused, send our calm advisory template.',
        done: false,
      },
    ],
    reassessment: { lastReviewedAt: null, notes: '' },
  };
}

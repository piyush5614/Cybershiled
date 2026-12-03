export function createDefaultWorkspace(companyName = 'Aarav Retail & Cloud Pvt. Ltd. (Sample SME)') {
  return {
    isSampleData: true,
    onboarding: {
      completed: false,
      companyName,
      industry: 'Retail & E-Commerce Services',
      employeeCount: '25–50 staff',
      monthlyRevenueBand: '₹15–50 lakh / month',
      primaryConcern: 'Suspicious staff logins, phishing emails & unmanaged AI tool usage',
    },
    assets: [
      {
        id: 'asset-web',
        name: 'Company Website & Customer Portal',
        category: 'Cloud & Web',
        criticality: 'High',
        notes: 'Hosted storefront & order portal used daily by customers',
      },
      {
        id: 'asset-email',
        name: 'Business Email & Admin Accounts',
        category: 'Identity & Email',
        criticality: 'Critical',
        notes: 'Google Workspace / Microsoft 365 accounts for billing and management',
      },
      {
        id: 'asset-laptops',
        name: 'Staff Laptops & Mobile Devices (28)',
        category: 'Devices',
        criticality: 'High',
        notes: 'Used for invoices, WhatsApp Business, and remote cloud access',
      },
      {
        id: 'asset-data',
        name: 'Customer & GST Billing Database',
        category: 'Data',
        criticality: 'Critical',
        notes: 'Customer phone numbers, addresses, invoices, and vendor records',
      },
      {
        id: 'asset-vendor',
        name: 'Third-Party Accounting & Logistics Apps',
        category: 'Vendors & SaaS',
        criticality: 'Medium',
        notes: 'External billing SaaS and courier API integrations',
      },
    ],
    threats: [
      {
        id: 'risk-phishing',
        title: 'Phishing-led account takeover',
        category: 'Phishing & Identity',
        plainDescription:
          'Fake login emails or WhatsApp links trick staff into sharing email or banking passwords.',
        assetId: 'asset-email',
        likelihood: 4,
        impact: 5,
        controlEffectiveness: 0.3, // Partial (30%) -> Residual 14.0
        estimatedLossInr: 450000, // ₹4.5 lakh sample SME loss estimate
        source: 'core',
      },
      {
        id: 'risk-ransomware',
        title: 'Ransomware',
        category: 'Malware & Disruption',
        plainDescription:
          'Malicious files lock laptops or billing records, halting daily operations until restored.',
        assetId: 'asset-laptops',
        likelihood: 3,
        impact: 5,
        controlEffectiveness: 0, // None (0%) -> Residual 15.0
        estimatedLossInr: 700000, // ₹7 lakh sample SME loss estimate
        source: 'core',
      },
      {
        id: 'risk-cloud',
        title: 'Cloud misconfiguration',
        category: 'Cloud Security',
        plainDescription:
          'Public storage buckets, open admin panels, or shared passwords expose customer files.',
        assetId: 'asset-web',
        likelihood: 3,
        impact: 4,
        controlEffectiveness: 0.3, // Partial (30%) -> Residual 8.4
        estimatedLossInr: 350000, // ₹3.5 lakh sample SME loss estimate
        source: 'core',
      },
      {
        id: 'risk-shadow-ai',
        title: 'Shadow AI data leak',
        category: 'Shadow AI & Apps',
        plainDescription:
          'Staff paste customer lists, contracts, or internal financials into unapproved free AI tools.',
        assetId: 'asset-data',
        likelihood: 4,
        impact: 4,
        controlEffectiveness: 0, // None (0%) -> Residual 16.0
        estimatedLossInr: 400000, // ₹4 lakh sample SME loss estimate
        source: 'shadow-ai',
      },
      {
        id: 'risk-vendor',
        title: 'Third-party/vendor compromise',
        category: 'Vendor Risk',
        plainDescription:
          'An external agency, freelancer, or SaaS vendor account with excess permissions gets breached.',
        assetId: 'asset-vendor',
        likelihood: 3,
        impact: 4,
        controlEffectiveness: 0, // None (0%) -> Residual 12.0
        estimatedLossInr: 300000, // ₹3 lakh sample SME loss estimate
        source: 'core',
      },
    ],
    shadowApps: [
      {
        id: 'app-chatgpt-free',
        toolName: 'Free Public AI Chatbot',
        category: 'Generative AI',
        dataShared: 'Customer Emails & Sales Sheets',
        approved: false,
        usersCount: 14,
        riskLevel: 'High',
        linkedThreatId: 'risk-shadow-ai',
        notes: 'No company account or data opt-out enabled.',
      },
      {
        id: 'app-pdf-converter',
        toolName: 'Online Free PDF Merger',
        category: 'Third-Party Web Utility',
        dataShared: 'Vendor Invoices & GST Docs',
        approved: false,
        usersCount: 9,
        riskLevel: 'Medium',
        linkedThreatId: null,
        notes: 'Uploads sensitive financial PDFs to unknown servers.',
      },
      {
        id: 'app-zoho-books',
        toolName: 'Cloud Accounting Suite',
        category: 'Business SaaS',
        dataShared: 'Invoices & Bank Reconciliation',
        approved: true,
        usersCount: 4,
        riskLevel: 'Low',
        linkedThreatId: null,
        notes: 'Approved vendor app; needs periodic access review.',
      },
    ],
    fixes: [
      {
        id: 'fix-shadow-ai-policy',
        threatId: 'risk-shadow-ai',
        title: 'Adopt 1-page AI & App Use Policy + Safe Workspace',
        plainAction:
          'Ban pasting customer/financial data into public AI tools, set a clear rulebook, and enable business-tier privacy mode.',
        costInr: 8000,
        targetControl: 0.7,
        effort: 'Low (1 week)',
        nistFunction: 'Govern',
        roadmapMonth: 'Month 1',
      },
      {
        id: 'fix-mfa-phishing',
        threatId: 'risk-phishing',
        title: 'Turn on 2-Step Verification (MFA) & Password Manager',
        plainAction:
          'Require app-based 2-step login for all email, cloud, and banking accounts plus a team password manager.',
        costInr: 12000,
        targetControl: 0.7,
        effort: 'Low (1–2 weeks)',
        nistFunction: 'Protect',
        roadmapMonth: 'Months 1–2',
      },
      {
        id: 'fix-cloud-hardening',
        threatId: 'risk-cloud',
        title: 'Cloud Access & Sharing Lockdown Checklist',
        plainAction:
          'Close public links, enforce least-privilege admin roles, and turn on automatic login alerts.',
        costInr: 10000,
        targetControl: 0.7,
        effort: 'Low–Medium (2 weeks)',
        nistFunction: 'Protect',
        roadmapMonth: 'Months 1–2',
      },
      {
        id: 'fix-backups-patching',
        threatId: 'risk-ransomware',
        title: 'Automated Offline Backups + Monthly Restore Drill',
        plainAction:
          'Set up encrypted daily backups separate from main laptops, auto-update OS/browsers, and test one restore.',
        costInr: 22000,
        targetControl: 0.7,
        effort: 'Low–Medium (3 weeks)',
        nistFunction: 'Protect & Recover',
        roadmapMonth: 'Months 2–3',
      },
      {
        id: 'fix-vendor-access',
        threatId: 'risk-vendor',
        title: 'Vendor Access Audit & Time-Limited Permissions',
        plainAction:
          'Remove unused agency/freelancer logins, add a simple security clause, and restrict vendor access to needed folders only.',
        costInr: 15000,
        targetControl: 0.5, // Vendor risk after roadmap uses 50% per brief
        effort: 'Medium (3–4 weeks)',
        nistFunction: 'Detect & Govern',
        roadmapMonth: 'Months 3–4',
      },
    ],
    // By default in the Fix Planner, select all 5 roadmap fixes so user sees 48 -> 80 and can toggle them live!
    selectedFixIds: [
      'fix-shadow-ai-policy',
      'fix-mfa-phishing',
      'fix-cloud-hardening',
      'fix-backups-patching',
      'fix-vendor-access',
    ],
    roadmap: [
      {
        id: 'rm-1',
        phase: 'Month 1',
        nist: ['Govern', 'Identify'],
        title: 'Assign Owner & Map What Matters',
        actions: [
          'Name one security point-person (owner or operations lead)',
          'List company laptops, email, website, customer data & apps',
          'Build the initial threat register & adopt the 1-page AI/app tool-use policy',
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
          'Review cloud sharing links & remove unnecessary admin rights',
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
          'Set up automated offline/cloud backups & test restoring 1 key folder',
          'Turn on automatic OS & browser patching across staff laptops',
          'Run a 20-minute staff session using the Phishing Checker examples',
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
          'Turn on login alerts for new devices or impossible-location sign-ins',
          'Audit external vendor/freelancer accounts and revoke stale access',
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
          'Run a 30-minute tabletop drill for a fake phishing account takeover',
          'Confirm emergency contacts (IT lead, bank fraud desk, CERT-In)',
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
          'Schedule an affordable external security check or basic pen-test',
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
        detail:
          'Check if any staff member clicked the link, entered a password, or saw unexpected sign-in alerts.',
        done: false,
      },
      {
        id: 'inc-2',
        stage: 'Detect',
        title: 'Capture evidence',
        detail:
          'Take screenshots of the suspicious message, sender address, and login activity timestamp before deleting.',
        done: false,
      },
      {
        id: 'inc-3',
        stage: 'Contain',
        title: 'Lock compromised accounts immediately',
        detail:
          'Sign out all active sessions, reset passwords from a clean device, and enable/verify 2-step login (MFA).',
        done: false,
      },
      {
        id: 'inc-4',
        stage: 'Contain',
        title: 'Alert bank & freeze suspicious transfers',
        detail:
          'If payment details or UPI/bank logins were exposed, call your bank fraud helpline immediately (India Cyber Crime Helpline: 1930).',
        done: false,
      },
      {
        id: 'inc-5',
        stage: 'Recover',
        title: 'Restore clean access & scan devices',
        detail:
          'Check email forwarding rules (attackers often hide auto-forward rules), update software, and restore files from clean backups if needed.',
        done: false,
      },
      {
        id: 'inc-6',
        stage: 'Communicate',
        title: 'Notify staff, partners & customers transparently',
        detail:
          'Warn team internally first so no one else clicks; if customer data or email was misused, send a calm, clear advisory using our template.',
        done: false,
      },
    ],
    reassessment: {
      lastReviewedAt: null,
      notes: '',
    },
  };
}

export const CONTROL_EFFECTIVENESS = {
  none: 0,
  partial: 0.3,
  vendor_roadmap: 0.5,
  strong: 0.7,
};

/**
 * Computes inherent risk, current residual risk, post-fix residual risk,
 * expected annual loss, and payback for a workspace.
 */
export function computeWorkspaceMetrics(workspace) {
  const threats = Array.isArray(workspace.threats) ? workspace.threats : [];
  const fixes = Array.isArray(workspace.fixes) ? workspace.fixes : [];
  const selectedFixIds = new Set(workspace.selectedFixIds || []);

  // Map riskId -> highest target control granted by any selected fix
  const activeFixBoostByThreat = new Map();
  for (const fix of fixes) {
    if (!selectedFixIds.has(fix.id)) continue;
    const prev = activeFixBoostByThreat.get(fix.threatId) ?? 0;
    if (fix.targetControl > prev) {
      activeFixBoostByThreat.set(fix.threatId, fix.targetControl);
    }
  }

  let totalInherent = 0;
  let totalResidualBefore = 0;
  let totalResidualAfter = 0;

  const enrichedThreats = threats.map((t) => {
    const likelihood = clampInt(t.likelihood, 1, 5);
    const impact = clampInt(t.impact, 1, 5);
    const inherent = likelihood * impact;
    const baseControl = clampFloat(t.controlEffectiveness ?? 0, 0, 0.9);
    const boostedControl = Math.max(
      baseControl,
      activeFixBoostByThreat.get(t.id) ?? baseControl
    );

    const residualBefore = round1(inherent * (1 - baseControl));
    const residualAfter = round1(inherent * (1 - boostedControl));

    // Annual probability assumption: L * 10% (10%..50%), scaled by remaining exposure
    const annualLikelihood = likelihood * 0.1;
    const incidentLossInr = Math.max(0, Number(t.estimatedLossInr) || 0);
    const expectedAnnualLossBefore = Math.round(
      annualLikelihood * incidentLossInr * (1 - baseControl)
    );
    const expectedAnnualLossAfter = Math.round(
      annualLikelihood * incidentLossInr * (1 - boostedControl)
    );

    totalInherent += inherent;
    totalResidualBefore += residualBefore;
    totalResidualAfter += residualAfter;

    return {
      ...t,
      likelihood,
      impact,
      inherent,
      controlEffectiveness: baseControl,
      effectiveControlAfterFixes: boostedControl,
      residualBefore,
      residualAfter,
      expectedAnnualLossBefore,
      expectedAnnualLossAfter,
      severity: getSeverityLabel(residualAfter),
    };
  });

  const maxPossibleRisk = threats.length * 25;
  const exactScoreBefore =
    maxPossibleRisk === 0
      ? 100
      : round1(100 * (1 - totalResidualBefore / maxPossibleRisk));
  const exactScoreAfter =
    maxPossibleRisk === 0
      ? 100
      : round1(100 * (1 - totalResidualAfter / maxPossibleRisk));

  // Rank all available fixes by risk reduced per INR spent (descending)
  const threatMap = new Map(enrichedThreats.map((t) => [t.id, t]));
  const rankedFixes = fixes
    .map((fix) => {
      const threat = threatMap.get(fix.threatId);
      const costInr = Math.max(1, Number(fix.costInr) || 1);
      if (!threat) {
        return {
          ...fix,
          riskReduced: 0,
          riskReducedPer10k: 0,
          annualLossReductionInr: 0,
          paybackMonths: null,
          selected: selectedFixIds.has(fix.id),
        };
      }

      const currentControl = threat.controlEffectiveness;
      const targetControl = Math.max(currentControl, fix.targetControl ?? 0.7);
      const residualWithFix = round1(threat.inherent * (1 - targetControl));
      const riskReduced = round1(Math.max(0, threat.residualBefore - residualWithFix));

      const annualLikelihood = threat.likelihood * 0.1;
      const incidentLossInr = Math.max(0, Number(threat.estimatedLossInr) || 0);
      const ealBefore = annualLikelihood * incidentLossInr * (1 - currentControl);
      const ealAfter = annualLikelihood * incidentLossInr * (1 - targetControl);
      const annualLossReductionInr = Math.round(Math.max(0, ealBefore - ealAfter));

      const paybackYears =
        annualLossReductionInr > 0 ? costInr / annualLossReductionInr : null;
      const paybackMonths =
        paybackYears !== null ? round1(paybackYears * 12) : null;

      return {
        ...fix,
        threatTitle: threat.title,
        riskReduced,
        riskReducedPer10k: round2((riskReduced / costInr) * 10000),
        annualLossReductionInr,
        paybackYears: paybackYears !== null ? round2(paybackYears) : null,
        paybackMonths,
        selected: selectedFixIds.has(fix.id),
      };
    })
    .sort((a, b) => b.riskReducedPer10k - a.riskReducedPer10k);

  const top5Fixes = rankedFixes.slice(0, 5);

  const selectedFixCostInr = rankedFixes
    .filter((f) => f.selected)
    .reduce((sum, f) => sum + (Number(f.costInr) || 0), 0);

  const totalExpectedLossBefore = enrichedThreats.reduce(
    (sum, t) => sum + t.expectedAnnualLossBefore,
    0
  );
  const totalExpectedLossAfter = enrichedThreats.reduce(
    (sum, t) => sum + t.expectedAnnualLossAfter,
    0
  );
  const totalLossReductionInr = Math.max(
    0,
    totalExpectedLossBefore - totalExpectedLossAfter
  );
  const combinedPaybackMonths =
    totalLossReductionInr > 0 && selectedFixCostInr > 0
      ? round1((selectedFixCostInr / totalLossReductionInr) * 12)
      : null;

  return {
    threats: enrichedThreats,
    rankedFixes,
    top5Fixes,
    summary: {
      riskCount: threats.length,
      maxPossibleRisk,
      totalInherent: round1(totalInherent),
      totalResidualBefore: round1(totalResidualBefore),
      totalResidualAfter: round1(totalResidualAfter),
      exactScoreBefore,
      exactScoreAfter,
      scoreBefore: Math.round(exactScoreBefore),
      scoreAfter: Math.round(exactScoreAfter),
      selectedFixCostInr,
      totalExpectedLossBefore,
      totalExpectedLossAfter,
      totalLossReductionInr,
      combinedPaybackMonths,
    },
  };
}

function getSeverityLabel(score) {
  if (score >= 15) return 'Critical';
  if (score >= 10) return 'High';
  if (score >= 5) return 'Medium';
  return 'Low';
}

function clampInt(val, min, max) {
  const n = Math.round(Number(val) || min);
  return Math.max(min, Math.min(max, n));
}

function clampFloat(val, min, max) {
  const n = Number(val);
  if (Number.isNaN(n)) return min;
  return Math.max(min, Math.min(max, n));
}

function round1(val) {
  return Math.round(val * 10) / 10;
}

function round2(val) {
  return Math.round(val * 100) / 100;
}

import { scoreLeadInputSchema, ScoreLeadInput, ScoreLeadResult } from "../types";

/**
 * Server-side Tool: Score Lead
 * Analyzes organization size, budget, use-case, and technology stack
 * to generate a composite fit score, predicted ARR, risk factors, and sales playbook.
 */
export async function executeScoreLead(input: ScoreLeadInput): Promise<ScoreLeadResult> {
  // Validate input via schema
  const parsed = scoreLeadInputSchema.parse(input);

  // Intentional error simulation trigger for reviewing error state
  if (parsed.simulateError) {
    // Artificial latency before error
    await new Promise((res) => setTimeout(res, 650));
    throw new Error(
      "Enrichment service 'Clearbit-Enrich-v2' failed to resolve corporate entity: HTTP 504 Gateway Timeout on upstream provider."
    );
  }

  // Artificial latency to simulate server computation & CRM lookup (800ms)
  await new Promise((res) => setTimeout(res, 850));

  // Compute Base Score
  let baseScore = 50;
  const fitFactors: ScoreLeadResult["fitFactors"] = [];
  const riskFactors: string[] = [];

  // Team size scoring
  if (parsed.teamSize >= 500) {
    baseScore += 25;
    fitFactors.push({
      factor: "Enterprise Scale Team",
      impact: "high",
      positive: true,
      explanation: `${parsed.teamSize} seats indicate massive expansion and seat-licensing potential.`,
    });
  } else if (parsed.teamSize >= 50) {
    baseScore += 15;
    fitFactors.push({
      factor: "Mid-Market Growth Scale",
      impact: "medium",
      positive: true,
      explanation: `${parsed.teamSize} team members with high velocity team onboarding potential.`,
    });
  } else {
    baseScore += 5;
    riskFactors.push("Small initial user base (< 50 members) may lengthen payback period.");
  }

  // Budget scoring
  if (parsed.annualBudgetUsd >= 100000) {
    baseScore += 25;
    fitFactors.push({
      factor: "Tier 1 Software Budget",
      impact: "high",
      positive: true,
      explanation: `$${parsed.annualBudgetUsd.toLocaleString()} annual budget matches Enterprise custom SLA tier.`,
    });
  } else if (parsed.annualBudgetUsd >= 30000) {
    baseScore += 15;
    fitFactors.push({
      factor: "Solid Growth Budget",
      impact: "medium",
      positive: true,
      explanation: `$${parsed.annualBudgetUsd.toLocaleString()} budget aligns directly with Standard Pro tier.`,
    });
  } else {
    riskFactors.push("Sub-$30k budget requires self-serve motion or multi-year commitment discounting.");
  }

  // Use case analysis
  if (parsed.useCase === "enterprise_migration") {
    baseScore += 10;
    fitFactors.push({
      factor: "High-Urgency Migration Initiative",
      impact: "high",
      positive: true,
      explanation: "Legacy displacement drives short 30-day decision cycles.",
    });
  } else if (parsed.useCase === "agentic_automation") {
    baseScore += 8;
    fitFactors.push({
      factor: "AI Agent Automation Focus",
      impact: "medium",
      positive: true,
      explanation: "Direct strategic alignment with platform agentic tool calling primitives.",
    });
  }

  // Stack synergy
  if (parsed.currentStack && parsed.currentStack.length > 0) {
    fitFactors.push({
      factor: "Complementary Tech Stack",
      impact: "low",
      positive: true,
      explanation: `Existing integrations with ${parsed.currentStack.join(", ")} expedite onboarding.`,
    });
  }

  // Clamp score
  const finalScore = Math.min(Math.max(baseScore, 10), 99);

  // Tier determination
  let tier: ScoreLeadResult["tier"] = "Standard Tier 3";
  let status: ScoreLeadResult["status"] = "Warm Opportunity";
  let dealVelocityDays = 45;
  let playbook = "Standard Sales Assisted Demo & Self-Serve Proof of Concept";

  if (finalScore >= 80) {
    tier = "Enterprise Tier 1";
    status = "Hot Lead";
    dealVelocityDays = 21;
    playbook = "Executive Briefing + Dedicated Solutions Engineer + Custom Security Review";
  } else if (finalScore >= 60) {
    tier = "Growth Tier 2";
    status = "Warm Opportunity";
    dealVelocityDays = 35;
    playbook = "Tailored Sandbox Access + Team Champion Onboarding Call";
  } else {
    tier = "Standard Tier 3";
    status = "Nurture";
    dealVelocityDays = 60;
    playbook = "Automated Email Drip + Community Access + Template Starter Kit";
  }

  // Estimate ARR
  const estimatedArr = Math.round(
    Math.max(parsed.annualBudgetUsd * 0.85, parsed.teamSize * 480)
  );

  return {
    companyName: parsed.companyName,
    score: finalScore,
    tier,
    status,
    estimatedArr,
    confidenceScore: 94,
    dealVelocityDays,
    fitFactors,
    riskFactors,
    recommendedPlaybook: playbook,
    nextSteps: [
      `Assign Senior Account Executive to ${parsed.companyName}`,
      "Prepare custom benchmark comparison for their current stack",
      "Send SOC2 compliance package and interactive sandbox invite",
    ],
    analyzedAt: new Date().toISOString(),
  };
}

export const scoreLeadTool = {
  description:
    "Analyzes a prospective client's team size, annual budget, and tech stack to compute an enterprise lead score, estimated ARR, risk analysis, and actionable next steps.",
  parameters: scoreLeadInputSchema,
  execute: executeScoreLead,
};

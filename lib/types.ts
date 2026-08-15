import { z } from "zod";

// ==========================================
// 1. LEAD SCORING TOOL CONTRACT
// ==========================================
export const scoreLeadInputSchema = z.object({
  companyName: z.string().describe("Name of the company or prospect"),
  teamSize: z.number().int().positive().describe("Estimated number of employees in the organization"),
  annualBudgetUsd: z.number().describe("Estimated annual software budget in USD (e.g. 50000)"),
  useCase: z.enum(["enterprise_migration", "agentic_automation", "team_expansion"]).describe("Primary initiative or evaluation driver"),
  currentStack: z.array(z.string()).optional().describe("Existing tools or technologies in the current stack"),
  simulateError: z.boolean().optional().describe("Set to true to simulate an intentional downstream server failure")
});

export type ScoreLeadInput = z.infer<typeof scoreLeadInputSchema>;

export interface LeadFitFactor {
  factor: string;
  impact: "high" | "medium" | "low";
  positive: boolean;
  explanation: string;
}

export interface ScoreLeadResult {
  companyName: string;
  score: number; // 0 to 100
  tier: "Enterprise Tier 1" | "Growth Tier 2" | "Standard Tier 3" | "Unqualified";
  status: "Hot Lead" | "Warm Opportunity" | "Nurture" | "Disqualified";
  estimatedArr: number;
  confidenceScore: number;
  dealVelocityDays: number;
  fitFactors: LeadFitFactor[];
  riskFactors: string[];
  recommendedPlaybook: string;
  nextSteps: string[];
  analyzedAt: string;
}

// ==========================================
// 2. META TAGS INSPECTOR TOOL CONTRACT
// ==========================================
export const fetchMetaTagsInputSchema = z.object({
  url: z.string().url().describe("Target URL to fetch, parse, and validate metadata tags for"),
  simulateError: z.boolean().optional().describe("Set to true to simulate an intentional network/DNS resolution error")
});

export type FetchMetaTagsInput = z.infer<typeof fetchMetaTagsInputSchema>;

export interface MetaTagItem {
  name: string;
  property?: string;
  content: string;
  status: "valid" | "warning" | "missing";
  recommendation?: string;
}

export interface MetaTagsResult {
  url: string;
  domain: string;
  title?: string;
  description?: string;
  ogImage?: string;
  canonical?: string;
  twitterCard?: string;
  favicon?: string;
  healthScore: number; // 0-100
  passedChecks: number;
  totalChecks: number;
  missingTags: string[];
  warnings: string[];
  tags: MetaTagItem[];
  performance: {
    ttfbMs: number;
    contentType: string;
    statusCode: number;
    sslSecure: boolean;
  };
  inspectedAt: string;
}

// ==========================================
// 3. USER INTERACTION (APPROVAL) TOOL CONTRACT
// ==========================================
export const requestApprovalInputSchema = z.object({
  actionId: z.string().describe("Unique identifier for this action"),
  actionName: z.string().describe("Human readable title of the requested action"),
  riskLevel: z.enum(["low", "medium", "high", "critical"]).describe("Security / risk assessment level"),
  targetEntity: z.string().describe("The recipient, database record, or resource affected"),
  payloadSummary: z.string().describe("Detailed summary of what will be executed once approved")
});

export type RequestApprovalInput = z.infer<typeof requestApprovalInputSchema>;

export interface RequestApprovalResult {
  actionId: string;
  approved: boolean;
  decidedBy: string;
  timestamp: string;
  executionStatus: "executed" | "declined";
  details: string;
}

// ==========================================
// 4. TOOL LIFECYCLE TYPED STATES
// ==========================================
export type ToolLifecycleState =
  | "input-streaming"  // Model is actively streaming the JSON arguments
  | "input-available"  // Arguments are complete, server execute() function is running
  | "output-available" // execute() resolved successfully with typed payload
  | "output-error";    // execute() threw an error / rejected

export interface BaseToolInvocation<TInput = Record<string, unknown>, TOutput = Record<string, unknown>> {
  toolCallId: string;
  toolName: string;
  state: ToolLifecycleState;
  args?: Partial<TInput>;
  result?: TOutput;
  error?: {
    message: string;
    code?: string;
    stackPreview?: string;
    retryable?: boolean;
  };
  startedAt?: number;
  completedAt?: number;
}

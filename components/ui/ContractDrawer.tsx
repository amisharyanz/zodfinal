"use strict";
import React, { useState } from "react";
import {
  FileCode2,
  X,
  Copy,
  Check,
  Code,
  Layers,
  Sparkles,
} from "lucide-react";

interface ContractDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContractDrawer: React.FC<ContractDrawerProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<"scoreLead" | "fetchMetaTags" | "requestApproval">("scoreLead");
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const contracts = {
    scoreLead: {
      name: "scoreLead",
      description:
        "Analyzes a prospective client's team size, annual budget, and tech stack to compute an enterprise lead score, estimated ARR, risk analysis, and actionable next steps.",
      zodSchema: `export const scoreLeadInputSchema = z.object({
  companyName: z.string().describe("Name of the company or prospect"),
  teamSize: z.number().int().positive().describe("Estimated number of employees in the organization"),
  annualBudgetUsd: z.number().describe("Estimated annual software budget in USD (e.g. 50000)"),
  useCase: z.enum(["enterprise_migration", "agentic_automation", "team_expansion"]),
  currentStack: z.array(z.string()).optional(),
  simulateError: z.boolean().optional().describe("Trigger intentional failure for error lifecycle review")
});`,
      returnType: `interface ScoreLeadResult {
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
}`,
    },
    fetchMetaTags: {
      name: "fetchMetaTags",
      description:
        "Fetches, parses, and validates HTML meta tags, OpenGraph attributes, Twitter cards, and SEO health score for any web URL.",
      zodSchema: `export const fetchMetaTagsInputSchema = z.object({
  url: z.string().url().describe("Target URL to fetch, parse, and validate metadata tags for"),
  simulateError: z.boolean().optional().describe("Trigger simulated network/DNS error")
});`,
      returnType: `interface MetaTagsResult {
  url: string;
  domain: string;
  title?: string;
  description?: string;
  ogImage?: string;
  canonical?: string;
  twitterCard?: string;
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
}`,
    },
    requestApproval: {
      name: "requestApproval",
      description:
        "Prompts the user for interactive confirmation before executing a critical high-impact operation or workflow change.",
      zodSchema: `export const requestApprovalInputSchema = z.object({
  actionId: z.string().describe("Unique identifier for this action"),
  actionName: z.string().describe("Human readable title of the requested action"),
  riskLevel: z.enum(["low", "medium", "high", "critical"]),
  targetEntity: z.string().describe("The recipient or cluster affected"),
  payloadSummary: z.string().describe("Summary of what will be executed")
});`,
      returnType: `interface RequestApprovalResult {
  actionId: string;
  approved: boolean;
  decidedBy: string;
  timestamp: string;
  executionStatus: "executed" | "declined";
  details: string;
}`,
    },
  };

  const current = contracts[activeTab];

  const handleCopy = () => {
    const text = `// Tool: ${current.name}\n\n// ZOD SCHEMA:\n${current.zodSchema}\n\n// RETURN TYPE:\n${current.returnType}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/80">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-lg bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <FileCode2 className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold text-white text-base">Zod Schema & Tool Contracts</h3>
              <p className="text-xs text-slate-400">
                Live typed schemas and return contracts for AI SDK tools
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied" : "Copy Contract"}
            </button>
            <button
              onClick={onClose}
              className="h-8 w-8 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 flex items-center justify-center transition"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Tab Selectors */}
        <div className="flex border-b border-slate-800 bg-slate-950/40 px-4 pt-2 gap-2">
          {(["scoreLead", "fetchMetaTags", "requestApproval"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3.5 py-2 text-xs font-medium rounded-t-lg transition border-t border-x ${
                activeTab === tab
                  ? "bg-slate-900 border-slate-700 text-blue-400 font-semibold"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              {tab === "scoreLead" && "Lead Scorer"}
              {tab === "fetchMetaTags" && "Meta Tags Inspector"}
              {tab === "requestApproval" && "Human Confirmation"}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-4 text-xs font-mono">
          <div>
            <span className="text-[11px] font-sans font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-1.5">
              <Sparkles className="h-3.5 w-3.5 text-blue-400" />
              Tool Description
            </span>
            <p className="text-slate-300 font-sans text-xs bg-slate-950 p-3 rounded-lg border border-slate-800">
              {current.description}
            </p>
          </div>

          <div>
            <span className="text-[11px] font-sans font-semibold uppercase tracking-wider text-purple-400 flex items-center gap-1.5 mb-1.5">
              <Code className="h-3.5 w-3.5 text-purple-400" />
              Zod Input Schema (Parameters)
            </span>
            <pre className="p-3.5 rounded-lg bg-black/80 border border-purple-900/40 text-purple-200 overflow-x-auto whitespace-pre leading-relaxed">
              {current.zodSchema}
            </pre>
          </div>

          <div>
            <span className="text-[11px] font-sans font-semibold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5 mb-1.5">
              <Layers className="h-3.5 w-3.5 text-emerald-400" />
              TypeScript Return Shape
            </span>
            <pre className="p-3.5 rounded-lg bg-black/80 border border-emerald-900/40 text-emerald-200 overflow-x-auto whitespace-pre leading-relaxed">
              {current.returnType}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};

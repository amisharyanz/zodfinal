"use strict";
import React, { useState } from "react";
import { ScoreLeadResult } from "@/lib/types";
import {
  Building2,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  DollarSign,
  Clock,
  Briefcase,
  ChevronRight,
  Sparkles,
  Share2,
  Check,
} from "lucide-react";

interface LeadScoreResultProps {
  result: ScoreLeadResult;
}

export const LeadScoreResult: React.FC<LeadScoreResultProps> = ({ result }) => {
  const [copied, setCopied] = useState(false);

  const handleCopySummary = () => {
    const summary = `Lead Scorecard for ${result.companyName}:
Score: ${result.score}/100 (${result.tier})
Estimated ARR: $${result.estimatedArr.toLocaleString()}
Recommended Playbook: ${result.recommendedPlaybook}`;
    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-emerald-400 border-emerald-500/40 bg-emerald-500/10";
    if (score >= 60) return "text-blue-400 border-blue-500/40 bg-blue-500/10";
    return "text-amber-400 border-amber-500/40 bg-amber-500/10";
  };

  return (
    <div className="rounded-xl border border-border/80 bg-slate-900/90 shadow-2xl backdrop-blur-md overflow-hidden text-slate-100 transition-all duration-300">
      {/* Header Banner */}
      <div className="p-4 sm:p-5 border-b border-border/50 bg-gradient-to-r from-slate-900 via-slate-800/80 to-slate-900 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <Building2 className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-base sm:text-lg text-white">{result.companyName}</h3>
              <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-blue-500/10 text-blue-300 border border-blue-500/20">
                {result.tier}
              </span>
            </div>
            <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
              <Sparkles className="h-3 w-3 text-blue-400" />
              Real-Time AI Enterprise Qualification
            </p>
          </div>
        </div>

        <button
          onClick={handleCopySummary}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Share2 className="h-3.5 w-3.5" />}
          {copied ? "Copied" : "Export Card"}
        </button>
      </div>

      {/* KPI Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 sm:p-5 bg-slate-950/40 border-b border-border/40">
        {/* Composite Score Gauge */}
        <div className="flex flex-col items-center justify-center p-3 rounded-lg bg-slate-900/60 border border-slate-800/80">
          <span className="text-xs text-slate-400 font-medium">Composite Score</span>
          <div className={`mt-1.5 flex items-baseline gap-1 text-2xl font-bold ${getScoreColor(result.score)} px-2.5 py-0.5 rounded-md border`}>
            <span>{result.score}</span>
            <span className="text-xs opacity-70">/100</span>
          </div>
          <span className="text-[11px] text-slate-400 mt-1">{result.status}</span>
        </div>

        {/* ARR Estimation */}
        <div className="flex flex-col items-center justify-center p-3 rounded-lg bg-slate-900/60 border border-slate-800/80">
          <span className="text-xs text-slate-400 font-medium">Estimated ARR</span>
          <div className="mt-1.5 flex items-center gap-1 text-xl font-bold text-emerald-400">
            <DollarSign className="h-4 w-4 text-emerald-500" />
            {result.estimatedArr.toLocaleString()}
          </div>
          <span className="text-[11px] text-slate-400 mt-1">Annual Potential</span>
        </div>

        {/* Sales Velocity */}
        <div className="flex flex-col items-center justify-center p-3 rounded-lg bg-slate-900/60 border border-slate-800/80">
          <span className="text-xs text-slate-400 font-medium">Deal Velocity</span>
          <div className="mt-1.5 flex items-center gap-1 text-xl font-bold text-blue-300">
            <Clock className="h-4 w-4 text-blue-400" />
            {result.dealVelocityDays} days
          </div>
          <span className="text-[11px] text-slate-400 mt-1">Expected Cycle</span>
        </div>

        {/* Model Confidence */}
        <div className="flex flex-col items-center justify-center p-3 rounded-lg bg-slate-900/60 border border-slate-800/80">
          <span className="text-xs text-slate-400 font-medium">Model Confidence</span>
          <div className="mt-1.5 flex items-center gap-1 text-xl font-bold text-slate-200">
            <TrendingUp className="h-4 w-4 text-purple-400" />
            {result.confidenceScore}%
          </div>
          <span className="text-[11px] text-emerald-400 mt-1">High Accuracy</span>
        </div>
      </div>

      {/* Main Content: Fit Factors & Playbook */}
      <div className="p-4 sm:p-5 space-y-4">
        {/* Fit Factors Section */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
            Key Evaluation Fit Factors
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {result.fitFactors.map((factor, idx) => (
              <div
                key={idx}
                className="p-2.5 rounded-lg bg-slate-800/40 border border-slate-700/50 flex items-start gap-2.5 hover:border-slate-600 transition"
              >
                <div className="mt-0.5 rounded-full p-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <Check className="h-3 w-3" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-200">{factor.factor}</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-700 text-slate-300 capitalize">
                      {factor.impact} impact
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">{factor.explanation}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Risk Factors (if any) */}
        {result.riskFactors && result.riskFactors.length > 0 && (
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-400/90 mb-2 flex items-center gap-1.5">
              <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
              Risk Assessment
            </h4>
            <div className="space-y-1.5">
              {result.riskFactors.map((risk, idx) => (
                <div
                  key={idx}
                  className="px-3 py-2 rounded-lg bg-amber-500/5 border border-amber-500/20 text-xs text-amber-200/90 flex items-start gap-2"
                >
                  <AlertTriangle className="h-3.5 w-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <span>{risk}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recommended Playbook */}
        <div className="p-3.5 rounded-lg bg-blue-950/20 border border-blue-800/30">
          <div className="flex items-center gap-2 mb-1.5">
            <Briefcase className="h-4 w-4 text-blue-400" />
            <h4 className="text-xs font-semibold text-blue-200">Recommended Sales Playbook</h4>
          </div>
          <p className="text-xs text-blue-100/80 mb-2.5">{result.recommendedPlaybook}</p>

          <div className="space-y-1 pt-2 border-t border-blue-900/40">
            <span className="text-[11px] font-medium text-slate-400">Action Plan:</span>
            {result.nextSteps.map((step, idx) => (
              <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                <ChevronRight className="h-3 w-3 text-blue-400 shrink-0" />
                <span>{step}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

"use strict";
import React, { useState } from "react";
import { RequestApprovalInput, RequestApprovalResult } from "@/lib/types";
import {
  ShieldAlert,
  CheckCircle2,
  XCircle,
  AlertOctagon,
  ArrowRight,
  UserCheck,
  Server,
  Lock,
} from "lucide-react";

interface ConfirmationCardProps {
  args: RequestApprovalInput;
  initialResult?: RequestApprovalResult;
  onConfirmDecision?: (decision: boolean) => void;
}

export const ConfirmationCard: React.FC<ConfirmationCardProps> = ({
  args,
  initialResult,
  onConfirmDecision,
}) => {
  const [result, setResult] = useState<RequestApprovalResult | undefined>(initialResult);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleDecision = async (approved: boolean) => {
    setIsProcessing(true);
    // Simulate server acknowledgement
    await new Promise((res) => setTimeout(res, 400));
    const newResult: RequestApprovalResult = {
      actionId: args.actionId || "act_demo",
      approved,
      decidedBy: "Operations Administrator",
      timestamp: new Date().toLocaleTimeString(),
      executionStatus: approved ? "executed" : "declined",
      details: approved
        ? `Authorized execution on cluster target '${args.targetEntity}'. Provisioning initiated.`
        : `Execution was declined. Operation aborted safely.`,
    };
    setResult(newResult);
    setIsProcessing(false);
    if (onConfirmDecision) {
      onConfirmDecision(approved);
    }
  };

  const getRiskBadge = (risk: string) => {
    switch (risk) {
      case "critical":
        return "bg-rose-500/10 text-rose-400 border-rose-500/30";
      case "high":
        return "bg-amber-500/10 text-amber-400 border-amber-500/30";
      case "medium":
        return "bg-blue-500/10 text-blue-400 border-blue-500/30";
      default:
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/30";
    }
  };

  return (
    <div className="rounded-xl border border-border/80 bg-slate-900/90 shadow-2xl backdrop-blur-md overflow-hidden text-slate-100 transition-all duration-300">
      {/* Header Banner */}
      <div className="p-4 sm:p-5 border-b border-border/50 bg-gradient-to-r from-slate-900 via-amber-950/20 to-slate-900 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Lock className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-base sm:text-lg text-white">
                Interactive Action Approval Required
              </h3>
              <span
                className={`text-xs px-2 py-0.5 rounded-full font-medium border uppercase tracking-wider ${getRiskBadge(
                  args.riskLevel || "high"
                )}`}
              >
                {args.riskLevel || "high"} Risk
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Client-side verification gate before execution
            </p>
          </div>
        </div>
      </div>

      {/* Action Payload Summary */}
      <div className="p-4 sm:p-5 space-y-4">
        <div className="p-3.5 rounded-lg bg-slate-950/70 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-medium text-slate-300">Operation:</span>
            <span className="font-mono text-slate-200 font-semibold">{args.actionName}</span>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-medium text-slate-300 flex items-center gap-1">
              <Server className="h-3.5 w-3.5 text-blue-400" />
              Target Entity:
            </span>
            <span className="font-mono text-blue-300 bg-blue-950/50 px-2 py-0.5 rounded border border-blue-900">
              {args.targetEntity}
            </span>
          </div>

          <div className="pt-2 border-t border-slate-800/80">
            <span className="text-[11px] text-slate-400 font-medium block mb-1">
              Payload & Change Summary:
            </span>
            <p className="text-xs text-slate-300 leading-relaxed bg-slate-900 p-2.5 rounded border border-slate-800">
              {args.payloadSummary}
            </p>
          </div>
        </div>

        {/* State: Pending Decision or Decided */}
        {!result ? (
          <div className="p-4 rounded-lg bg-slate-800/40 border border-slate-700/60 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <AlertOctagon className="h-4 w-4 text-amber-400 shrink-0" />
              <span>Proceeding will apply the above changes immediately.</span>
            </div>

            <div className="flex items-center gap-2.5 w-full sm:w-auto">
              <button
                disabled={isProcessing}
                onClick={() => handleDecision(false)}
                className="flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition"
              >
                Decline
              </button>
              <button
                disabled={isProcessing}
                onClick={() => handleDecision(true)}
                className="flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-950 flex items-center justify-center gap-1.5 transition"
              >
                {isProcessing ? (
                  "Processing..."
                ) : (
                  <>
                    Authorize & Run <ArrowRight className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          <div
            className={`p-3.5 rounded-lg border flex items-center justify-between gap-3 transition-all duration-300 ${
              result.approved
                ? "bg-emerald-950/20 border-emerald-800/40 text-emerald-300"
                : "bg-rose-950/20 border-rose-800/40 text-rose-300"
            }`}
          >
            <div className="flex items-center gap-2.5 text-xs">
              {result.approved ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
              ) : (
                <XCircle className="h-5 w-5 text-rose-400 shrink-0" />
              )}
              <div>
                <span className="font-semibold block">
                  {result.approved ? "Action Approved & Executed" : "Action Declined by User"}
                </span>
                <span className="text-[11px] opacity-80">{result.details}</span>
              </div>
            </div>

            <div className="text-right text-[11px] opacity-70 shrink-0 flex items-center gap-1">
              <UserCheck className="h-3.5 w-3.5" />
              <span>{result.timestamp}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

"use strict";
import React, { useState, useEffect } from "react";
import { BaseToolInvocation, ToolLifecycleState } from "@/lib/types";
import { LeadScoreResult } from "./LeadScoreResult";
import { MetaTagsResultCard } from "./MetaTagsResult";
import { ConfirmationCard } from "./ConfirmationCard";
import { ToolErrorCard } from "./ToolErrorCard";
import {
  Cpu,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  Code2,
  Clock,
  Sparkles,
} from "lucide-react";

interface ToolLifecycleCardProps {
  invocation: BaseToolInvocation;
  onRetry?: () => void;
  onConfirmDecision?: (approved: boolean) => void;
}

export const ToolLifecycleCard: React.FC<ToolLifecycleCardProps> = ({
  invocation,
  onRetry,
  onConfirmDecision,
}) => {
  const { toolName, state, args, result, error } = invocation;
  const [elapsedMs, setElapsedMs] = useState(0);

  // Measure execution latency while executing
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (state === "input-available" || state === "input-streaming") {
      const start = Date.now();
      interval = setInterval(() => {
        setElapsedMs(Date.now() - start);
      }, 50);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [state]);

  // Determine State Color & Badge
  const getStateBadge = (st: ToolLifecycleState) => {
    switch (st) {
      case "input-streaming":
        return {
          label: "1. Input Streaming",
          badgeClass: "bg-purple-500/10 text-purple-300 border-purple-500/30",
          icon: <Sparkles className="h-3.5 w-3.5 text-purple-400 animate-spin" />,
        };
      case "input-available":
        return {
          label: "2. Input Available (Executing)",
          badgeClass: "bg-blue-500/10 text-blue-300 border-blue-500/30",
          icon: <Loader2 className="h-3.5 w-3.5 text-blue-400 animate-spin" />,
        };
      case "output-available":
        return {
          label: "3. Output Available",
          badgeClass: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
          icon: <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />,
        };
      case "output-error":
        return {
          label: "4. Output Error (Handled)",
          badgeClass: "bg-rose-500/10 text-rose-300 border-rose-500/30",
          icon: <AlertTriangle className="h-3.5 w-3.5 text-rose-400" />,
        };
    }
  };

  const badge = getStateBadge(state);

  // Check if result object actually contains an error flag from mock or server
  const isActualError =
    state === "output-error" ||
    (result && typeof result === "object" && (result as any).isError === true);

  return (
    <div className="my-3 space-y-2 tool-card-transition">
      {/* Lifecycle Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 font-mono text-slate-300">
            <Cpu className="h-3.5 w-3.5 text-blue-400" />
            <span className="font-semibold text-white">{toolName}</span>
          </div>

          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium border ${badge.badgeClass}`}
          >
            {badge.icon}
            {badge.label}
          </span>
        </div>

        {(state === "input-available" || state === "input-streaming") && (
          <div className="flex items-center gap-1 text-[11px] text-slate-400 font-mono">
            <Clock className="h-3 w-3 text-blue-400" />
            <span>{elapsedMs} ms</span>
          </div>
        )}
      </div>

      {/* STATE 1: INPUT STREAMING */}
      {state === "input-streaming" && (
        <div className="rounded-xl border border-purple-500/30 bg-purple-950/10 p-4 space-y-3 backdrop-blur-sm animate-pulse">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-purple-300 flex items-center gap-1.5">
              <Code2 className="h-4 w-4 text-purple-400" />
              Streaming tool parameters from LLM...
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-purple-900/50 text-purple-200 font-mono">
              PARSING CHUNKS
            </span>
          </div>

          {/* Live Parameter Arguments Stream */}
          <div className="p-3 rounded-lg bg-black/60 border border-purple-900/40 font-mono text-xs text-purple-200">
            {args && Object.keys(args).length > 0 ? (
              <pre className="whitespace-pre-wrap break-all">
                {JSON.stringify(args, null, 2)}
              </pre>
            ) : (
              <div className="flex items-center gap-2 text-slate-500">
                <span className="inline-block h-2 w-2 rounded-full bg-purple-400 animate-ping" />
                <span>Buffering tokens...</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* STATE 2: INPUT AVAILABLE (EXECUTING) */}
      {state === "input-available" && (
        <div className="rounded-xl border border-blue-500/30 bg-slate-900/80 p-4 space-y-3 backdrop-blur-sm shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Loader2 className="h-4 w-4 text-blue-400 animate-spin" />
              <span className="text-xs font-semibold text-blue-200">
                Executing Server-side `{toolName}` Function
              </span>
            </div>
            <span className="text-[11px] font-mono text-slate-400">
              Running Zod validate & execute...
            </span>
          </div>

          {/* Argument Chips */}
          {args && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {Object.entries(args).map(([k, v]) => (
                <div
                  key={k}
                  className="px-2.5 py-1 rounded-md bg-slate-800/80 border border-slate-700 text-xs font-mono text-slate-300 flex items-center gap-1.5"
                >
                  <span className="text-slate-400 font-semibold">{k}:</span>
                  <span className="text-blue-300 font-medium">
                    {typeof v === "object" ? JSON.stringify(v) : String(v)}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Shimmer skeleton progress */}
          <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full w-full animate-shimmer" />
          </div>
        </div>
      )}

      {/* STATE 4: OUTPUT ERROR */}
      {isActualError && (
        <ToolErrorCard
          toolName={toolName}
          args={args as Record<string, unknown>}
          error={
            error ||
            (result && typeof result === "object"
              ? (result as any)
              : { message: "Unknown server error occurred" })
          }
          onRetry={onRetry}
        />
      )}

      {/* STATE 3: OUTPUT AVAILABLE (RICH COMPONENT RENDER) */}
      {state === "output-available" && !isActualError && result && (
        <div className="tool-card-transition">
          {toolName === "scoreLead" && (
            <LeadScoreResult result={result as any} />
          )}

          {toolName === "fetchMetaTags" && (
            <MetaTagsResultCard result={result as any} />
          )}

          {toolName === "requestApproval" && (
            <ConfirmationCard
              args={(args || {}) as any}
              initialResult={result as any}
              onConfirmDecision={onConfirmDecision}
            />
          )}

          {/* Generic fallback component if an unknown tool is invoked */}
          {toolName !== "scoreLead" &&
            toolName !== "fetchMetaTags" &&
            toolName !== "requestApproval" && (
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-slate-200">
                <pre>{JSON.stringify(result, null, 2)}</pre>
              </div>
            )}
        </div>
      )}
    </div>
  );
};

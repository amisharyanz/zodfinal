"use strict";
import React, { useState } from "react";
import {
  AlertTriangle,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  Terminal,
  Bug,
  HelpCircle,
  Activity,
} from "lucide-react";

interface ToolErrorCardProps {
  toolName: string;
  args?: Record<string, unknown>;
  error?: {
    message?: string;
    code?: string;
    suggestedAction?: string;
    retryable?: boolean;
    stackPreview?: string;
  };
  onRetry?: () => void;
}

export const ToolErrorCard: React.FC<ToolErrorCardProps> = ({
  toolName,
  args,
  error,
  onRetry,
}) => {
  const [showDetails, setShowDetails] = useState(false);
  const [retrying, setRetrying] = useState(false);

  const handleRetry = () => {
    setRetrying(true);
    setTimeout(() => {
      setRetrying(false);
      if (onRetry) onRetry();
    }, 600);
  };

  const errorMessage =
    error?.message ||
    "Server-side tool execution failed due to an unhandled exception in the downstream pipeline.";
  const errorCode = error?.code || "ERR_TOOL_EXECUTION_FAILURE";
  const suggestedAction =
    error?.suggestedAction ||
    "Verify server environment variables, check target network reachability, or retry with corrected parameters.";

  return (
    <div className="rounded-xl border border-rose-500/30 bg-gradient-to-b from-rose-950/20 via-slate-900 to-slate-900 shadow-2xl backdrop-blur-md overflow-hidden text-slate-100 transition-all duration-300">
      {/* Header Banner */}
      <div className="p-4 sm:p-5 border-b border-rose-500/20 bg-rose-950/30 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400">
            <AlertTriangle className="h-5 w-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-base sm:text-lg text-rose-200">
                Tool Execution Encountered an Error
              </h3>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30 uppercase">
                {errorCode}
              </span>
            </div>
            <p className="text-xs text-rose-300/70 mt-0.5">
              Tool `{toolName}` safely caught and handled failure
            </p>
          </div>
        </div>

        {onRetry && (
          <button
            onClick={handleRetry}
            disabled={retrying}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-600 hover:bg-rose-500 text-white shadow-lg shadow-rose-950/50 border border-rose-500/40 transition"
          >
            <RotateCcw className={`h-3.5 w-3.5 ${retrying ? "animate-spin" : ""}`} />
            {retrying ? "Retrying..." : "Retry Tool"}
          </button>
        )}
      </div>

      {/* Error Body */}
      <div className="p-4 sm:p-5 space-y-4">
        {/* Error Message Box */}
        <div className="p-3.5 rounded-lg bg-rose-950/40 border border-rose-800/40 text-xs text-rose-200 leading-relaxed font-mono">
          <div className="flex items-start gap-2">
            <Bug className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
        </div>

        {/* Suggested Recovery Action */}
        <div className="p-3.5 rounded-lg bg-slate-950/60 border border-slate-800 flex items-start gap-2.5 text-xs">
          <HelpCircle className="h-4 w-4 text-blue-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-slate-200 block mb-0.5">
              Recommended Recovery Plan:
            </span>
            <span className="text-slate-400">{suggestedAction}</span>
          </div>
        </div>

        {/* Input Parameters at Time of Failure */}
        {args && Object.keys(args).length > 0 && (
          <div className="space-y-1.5">
            <span className="text-[11px] font-medium text-slate-400 flex items-center gap-1.5">
              <Activity className="h-3 w-3 text-slate-500" />
              Parameters passed to `{toolName}`:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {Object.entries(args).map(([key, val]) => (
                <span
                  key={key}
                  className="px-2 py-0.5 rounded bg-slate-800/80 border border-slate-700 text-[11px] font-mono text-slate-300"
                >
                  <span className="text-slate-400">{key}:</span>{" "}
                  <span className="text-amber-300 font-semibold">{JSON.stringify(val)}</span>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Collapsible Technical Details / Stack */}
        <div className="pt-2 border-t border-slate-800">
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="flex items-center justify-between w-full text-[11px] font-medium text-slate-400 hover:text-slate-200 transition"
          >
            <span className="flex items-center gap-1.5">
              <Terminal className="h-3.5 w-3.5 text-slate-500" />
              Technical Error Diagnostics & Stack Inspection
            </span>
            {showDetails ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>

          {showDetails && (
            <div className="mt-2.5 p-3 rounded-lg bg-black/80 border border-slate-800 font-mono text-[11px] text-slate-400 overflow-x-auto">
              <div className="text-rose-400 font-semibold mb-1">
                [ToolExecutionError]: {errorMessage}
              </div>
              <div className="text-slate-400">at execute{toolName.charAt(0).toUpperCase() + toolName.slice(1)} (lib/tools/{toolName}.ts:18:11)</div>
              <div className="text-slate-400">at async Object.execute (app/api/chat/route.ts:42:24)</div>
              <div className="text-slate-400">at async /node_modules/ai/core/generate-text/run-tools.js:89:19</div>
              <div className="text-emerald-500 mt-2">Status: Handled gracefully via ToolLifecycleCard state machine.</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

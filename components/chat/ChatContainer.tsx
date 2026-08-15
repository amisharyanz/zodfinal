"use strict";
import React, { useEffect, useRef } from "react";
import { ChatMessage, MessageItem } from "./MessageItem";
import {
  Cpu,
  Sparkles,
  Layers,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

interface ChatContainerProps {
  messages: ChatMessage[];
  onRetryTool: (toolCallId: string) => void;
  onConfirmDecision: (toolCallId: string, approved: boolean) => void;
  onSelectPrompt: (prompt: string) => void;
}

export const ChatContainer: React.FC<ChatContainerProps> = ({
  messages,
  onRetryTool,
  onConfirmDecision,
  onSelectPrompt,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Welcome & Tool Architecture Overview Banner */}
        {messages.length <= 1 && (
          <div className="rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900/90 to-slate-950/80 p-5 sm:p-6 shadow-2xl backdrop-blur-md space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                <Cpu className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white tracking-tight">
                  AI Server Tools with Typed Lifecycle & Zod Schemas
                </h2>
                <p className="text-xs text-slate-400">
                  Full end-to-end implementation of Server-side & Client tools with 4-stage visual transitions.
                </p>
              </div>
            </div>

            {/* 4 State Machine Visualizer */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
              <div className="p-3 rounded-lg bg-slate-900/80 border border-purple-500/30 text-xs space-y-1">
                <span className="text-[10px] font-mono uppercase text-purple-400 font-semibold block">
                  State 1
                </span>
                <span className="font-semibold text-slate-200 block">Input Streaming</span>
                <p className="text-[11px] text-slate-400 leading-tight">
                  Live JSON token parsing & skeleton animation.
                </p>
              </div>

              <div className="p-3 rounded-lg bg-slate-900/80 border border-blue-500/30 text-xs space-y-1">
                <span className="text-[10px] font-mono uppercase text-blue-400 font-semibold block">
                  State 2
                </span>
                <span className="font-semibold text-slate-200 block">Input Available</span>
                <p className="text-[11px] text-slate-400 leading-tight">
                  Server execution in progress with live timer.
                </p>
              </div>

              <div className="p-3 rounded-lg bg-slate-900/80 border border-emerald-500/30 text-xs space-y-1">
                <span className="text-[10px] font-mono uppercase text-emerald-400 font-semibold block">
                  State 3
                </span>
                <span className="font-semibold text-slate-200 block">Output Available</span>
                <p className="text-[11px] text-slate-400 leading-tight">
                  Morphs into rich interactive scorecard & findings.
                </p>
              </div>

              <div className="p-3 rounded-lg bg-slate-900/80 border border-rose-500/30 text-xs space-y-1">
                <span className="text-[10px] font-mono uppercase text-rose-400 font-semibold block">
                  State 4
                </span>
                <span className="font-semibold text-slate-200 block">Output Error</span>
                <p className="text-[11px] text-slate-400 leading-tight">
                  Designed non-crashing failure with retry button.
                </p>
              </div>
            </div>

            {/* Quick Starter Prompts */}
            <div className="pt-3 border-t border-slate-800/80 space-y-2">
              <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-blue-400" />
                Try these evaluation scenarios:
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  onClick={() =>
                    onSelectPrompt(
                      "Analyze and score enterprise lead for Netflix with 1,400 employees and $350,000 annual budget."
                    )
                  }
                  className="p-2.5 rounded-lg bg-slate-800/50 hover:bg-slate-800 border border-slate-700/60 hover:border-slate-600 text-left transition text-xs flex items-center justify-between group"
                >
                  <div>
                    <span className="font-medium text-slate-200 block">
                      1. Score Enterprise Lead (Scorecard)
                    </span>
                    <span className="text-[11px] text-slate-400">
                      Zod validation + composite ARR calculation
                    </span>
                  </div>
                  <Layers className="h-4 w-4 text-blue-400 opacity-70 group-hover:opacity-100 transition" />
                </button>

                <button
                  onClick={() =>
                    onSelectPrompt(
                      "Fetch and inspect SEO meta tags and OpenGraph card for https://github.com"
                    )
                  }
                  className="p-2.5 rounded-lg bg-slate-800/50 hover:bg-slate-800 border border-slate-700/60 hover:border-slate-600 text-left transition text-xs flex items-center justify-between group"
                >
                  <div>
                    <span className="font-medium text-slate-200 block">
                      2. Inspect URL Meta Tags (Audit Card)
                    </span>
                    <span className="text-[11px] text-slate-400">
                      OpenGraph social preview + findings table
                    </span>
                  </div>
                  <ShieldCheck className="h-4 w-4 text-emerald-400 opacity-70 group-hover:opacity-100 transition" />
                </button>

                <button
                  onClick={() =>
                    onSelectPrompt(
                      "Simulate a downstream server gateway timeout error on lead score tool."
                    )
                  }
                  className="p-2.5 rounded-lg bg-slate-800/50 hover:bg-slate-800 border border-rose-500/20 hover:border-rose-500/40 text-left transition text-xs flex items-center justify-between group"
                >
                  <div>
                    <span className="font-medium text-rose-200 block">
                      3. Test Designed Error State (Retryable)
                    </span>
                    <span className="text-[11px] text-rose-300/70">
                      Gracefully handles failure without crashing
                    </span>
                  </div>
                  <CheckCircle2 className="h-4 w-4 text-rose-400 opacity-70 group-hover:opacity-100 transition" />
                </button>

                <button
                  onClick={() =>
                    onSelectPrompt(
                      "Request approval for production cluster data migration to eu-central-cluster-prod."
                    )
                  }
                  className="p-2.5 rounded-lg bg-slate-800/50 hover:bg-slate-800 border border-amber-500/20 hover:border-amber-500/40 text-left transition text-xs flex items-center justify-between group"
                >
                  <div>
                    <span className="font-medium text-amber-200 block">
                      4. Human Approval Gate (Client Tool)
                    </span>
                    <span className="text-[11px] text-amber-300/70">
                      User confirmation before executing changes
                    </span>
                  </div>
                  <Sparkles className="h-4 w-4 text-amber-400 opacity-70 group-hover:opacity-100 transition" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Message Thread */}
        {messages.map((message) => (
          <MessageItem
            key={message.id}
            message={message}
            onRetryTool={onRetryTool}
            onConfirmDecision={onConfirmDecision}
          />
        ))}
      </div>
    </div>
  );
};

"use strict";
import React from "react";
import {
  Cpu,
  FileCode,
  Sparkles,
  ShieldCheck,
  RefreshCw,
} from "lucide-react";

interface HeaderProps {
  onOpenContracts: () => void;
  onResetChat: () => void;
  isStreaming?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenContracts,
  onResetChat,
  isStreaming,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/70 bg-slate-950/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Brand / Logo */}
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
            <Cpu className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-white text-base sm:text-lg tracking-tight">
                Zod AI Server Tools
              </h1>
              <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                Typed Lifecycle
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">
              Vercel AI SDK 4-Stage State Machine & Rich Component Rendering
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Status Indicator */}
          <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-[11px] text-slate-300">
            <span
              className={`h-2 w-2 rounded-full ${
                isStreaming
                  ? "bg-amber-400 animate-ping"
                  : "bg-emerald-400"
              }`}
            />
            <span>{isStreaming ? "Streaming Tool Part..." : "Engine Ready"}</span>
          </div>

          {/* View Zod Contract Button */}
          <button
            onClick={onOpenContracts}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600/10 hover:bg-blue-600/20 text-blue-300 border border-blue-500/30 hover:border-blue-500/50 transition"
          >
            <FileCode className="h-4 w-4 text-blue-400" />
            <span className="hidden sm:inline">Inspect</span> Contracts
          </button>

          {/* Reset Demo Button */}
          <button
            onClick={onResetChat}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition"
            title="Reset Chat Session"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>
    </header>
  );
};

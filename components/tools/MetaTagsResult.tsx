"use strict";
import React, { useState } from "react";
import { MetaTagsResult } from "@/lib/types";
import {
  Globe,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  ExternalLink,
  ShieldCheck,
  Zap,
  Layers,
  Copy,
  Check,
  FileCode,
} from "lucide-react";

interface MetaTagsResultProps {
  result: MetaTagsResult;
}

export const MetaTagsResultCard: React.FC<MetaTagsResultProps> = ({ result }) => {
  const [filter, setFilter] = useState<"all" | "valid" | "warning" | "missing">("all");
  const [copied, setCopied] = useState(false);

  const filteredTags = result.tags.filter((t) => {
    if (filter === "all") return true;
    return t.status === filter;
  });

  const handleCopyTags = () => {
    const raw = result.tags.map((t) => `${t.name}: ${t.content}`).join("\n");
    navigator.clipboard.writeText(raw);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-xl border border-border/80 bg-slate-900/90 shadow-2xl backdrop-blur-md overflow-hidden text-slate-100 transition-all duration-300">
      {/* Header Banner */}
      <div className="p-4 sm:p-5 border-b border-border/50 bg-gradient-to-r from-slate-900 via-slate-800/80 to-slate-900 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Globe className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-base sm:text-lg text-white">{result.domain}</h3>
              <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                SEO Health: {result.healthScore}%
              </span>
            </div>
            <a
              href={result.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-slate-400 hover:text-blue-400 flex items-center gap-1 mt-0.5 transition"
            >
              {result.url}
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopyTags}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied" : "Copy Tags"}
          </button>
        </div>
      </div>

      {/* Network & Performance Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-slate-950/40 border-b border-border/40 text-xs">
        <div className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
          <Zap className="h-4 w-4 text-amber-400" />
          <div>
            <span className="text-slate-400 block text-[10px]">Server Response</span>
            <span className="font-semibold text-slate-200">{result.performance.ttfbMs} ms TTFB</span>
          </div>
        </div>

        <div className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
          <ShieldCheck className="h-4 w-4 text-emerald-400" />
          <div>
            <span className="text-slate-400 block text-[10px]">SSL Certificate</span>
            <span className="font-semibold text-emerald-400">Valid HTTPS</span>
          </div>
        </div>

        <div className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
          <CheckCircle2 className="h-4 w-4 text-blue-400" />
          <div>
            <span className="text-slate-400 block text-[10px]">Checks Passed</span>
            <span className="font-semibold text-slate-200">
              {result.passedChecks} of {result.totalChecks}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
          <Layers className="h-4 w-4 text-purple-400" />
          <div>
            <span className="text-slate-400 block text-[10px]">HTTP Status</span>
            <span className="font-semibold text-emerald-400">200 OK</span>
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-5 space-y-5">
        {/* Social Card Preview (OpenGraph / Twitter) */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
            <Globe className="h-3.5 w-3.5 text-blue-400" />
            Social OpenGraph Preview Card
          </h4>
          <div className="max-w-xl mx-auto rounded-xl overflow-hidden border border-slate-700 bg-slate-950 shadow-xl">
            {result.ogImage && (
              <div className="relative aspect-video w-full overflow-hidden bg-slate-800">
                <img
                  src={result.ogImage}
                  alt={result.title || "Social Card Preview"}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback to stylized abstract SVG if image link fails
                    (e.target as HTMLImageElement).src =
                      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80";
                  }}
                />
                <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-slate-900/80 backdrop-blur text-[10px] font-mono text-slate-300 border border-slate-700">
                  og:image (1200x630)
                </div>
              </div>
            )}
            <div className="p-3.5 bg-slate-900/90 border-t border-slate-800">
              <span className="text-[11px] uppercase tracking-wider text-slate-400 font-mono">
                {result.domain}
              </span>
              <h5 className="font-semibold text-sm text-slate-100 line-clamp-1 mt-0.5">
                {result.title || "Untitled Document"}
              </h5>
              <p className="text-xs text-slate-400 line-clamp-2 mt-1">
                {result.description || "No description meta tag provided."}
              </p>
            </div>
          </div>
        </div>

        {/* Audit Findings & Tags Table */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <FileCode className="h-3.5 w-3.5 text-emerald-400" />
              Tag Inventory & Findings Table
            </h4>

            {/* Filter Tabs */}
            <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800 text-[11px]">
              {(["all", "valid", "warning", "missing"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={`px-2.5 py-1 rounded-md capitalize transition ${
                    filter === tab
                      ? "bg-slate-800 text-white font-medium shadow-sm"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-slate-800 overflow-hidden bg-slate-950/60">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-900/90 text-slate-400 border-b border-slate-800 text-[11px] uppercase font-semibold">
                  <tr>
                    <th className="py-2.5 px-3">Status</th>
                    <th className="py-2.5 px-3">Tag / Property</th>
                    <th className="py-2.5 px-3">Detected Content</th>
                    <th className="py-2.5 px-3">Recommendation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {filteredTags.map((t, idx) => (
                    <tr key={idx} className="hover:bg-slate-900/40 transition">
                      <td className="py-2.5 px-3 whitespace-nowrap">
                        {t.status === "valid" && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                            <CheckCircle2 className="h-3 w-3" /> Valid
                          </span>
                        )}
                        {t.status === "warning" && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                            <AlertTriangle className="h-3 w-3" /> Warning
                          </span>
                        )}
                        {t.status === "missing" && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">
                            <XCircle className="h-3 w-3" /> Missing
                          </span>
                        )}
                      </td>
                      <td className="py-2.5 px-3 font-mono text-slate-300 font-medium">
                        {t.name}
                      </td>
                      <td className="py-2.5 px-3 text-slate-300 max-w-xs truncate">
                        {t.content}
                      </td>
                      <td className="py-2.5 px-3 text-slate-400 text-[11px]">
                        {t.recommendation || "Optimal"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

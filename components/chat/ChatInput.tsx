"use strict";
import React, { useState, useRef, useEffect } from "react";
import {
  Send,
  Sparkles,
  Building2,
  Globe,
  AlertTriangle,
  Lock,
} from "lucide-react";

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, isLoading }) => {
  const [input, setInput] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const testPrompts = [
    {
      label: "Score Enterprise Lead",
      icon: <Building2 className="h-3 w-3 text-blue-400" />,
      text: "Analyze and score enterprise lead for Netflix with 1,400 employees and $350,000 annual budget.",
    },
    {
      label: "Inspect URL & Meta Tags",
      icon: <Globe className="h-3 w-3 text-emerald-400" />,
      text: "Fetch and inspect SEO meta tags and OpenGraph card for https://github.com",
    },
    {
      label: "Test Designed Error State",
      icon: <AlertTriangle className="h-3 w-3 text-rose-400" />,
      text: "Simulate a downstream server gateway timeout error on lead score tool.",
    },
    {
      label: "Human Approval Gate",
      icon: <Lock className="h-3 w-3 text-amber-400" />,
      text: "Request approval for production cluster data migration to eu-central-cluster-prod.",
    },
  ];

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || isLoading) return;
    onSendMessage(input.trim());
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  // Auto resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(
        textareaRef.current.scrollHeight,
        140
      )}px`;
    }
  }, [input]);

  return (
    <div className="border-t border-slate-800 bg-slate-950/90 backdrop-blur-md p-4 sticky bottom-0 z-30">
      <div className="max-w-4xl mx-auto space-y-3">
        {/* Prebuilt Test Prompt Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 shrink-0 flex items-center gap-1">
            <Sparkles className="h-3 w-3 text-blue-400" />
            Quick Demos:
          </span>
          {testPrompts.map((prompt, idx) => (
            <button
              key={idx}
              disabled={isLoading}
              onClick={() => onSendMessage(prompt.text)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700 whitespace-nowrap transition text-xs shrink-0 disabled:opacity-50"
            >
              {prompt.icon}
              <span>{prompt.label}</span>
            </button>
          ))}
        </div>

        {/* Textarea Form */}
        <form onSubmit={handleSubmit} className="relative flex items-center">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
            placeholder="Ask the AI to score a lead, inspect a URL's meta tags, or trigger a tool..."
            rows={1}
            className="w-full resize-none rounded-xl bg-slate-900/90 border border-slate-700/80 px-4 py-3 pr-14 text-sm text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition shadow-inner"
          />

          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="absolute right-2.5 p-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white disabled:opacity-40 disabled:hover:bg-blue-600 transition shadow-md shadow-blue-900/50"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>

        <p className="text-[11px] text-center text-slate-400">
          Tools are validated with Zod schemas and rendered via 4-part typed state transitions (input-streaming, input-available, output-available, output-error).
        </p>
      </div>
    </div>
  );
};

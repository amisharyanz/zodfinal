"use strict";
import React from "react";
import { BaseToolInvocation } from "@/lib/types";
import { ToolLifecycleCard } from "../tools/ToolLifecycleCard";
import { Bot, User } from "lucide-react";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  toolInvocations?: BaseToolInvocation[];
}

interface MessageItemProps {
  message: ChatMessage;
  onRetryTool?: (toolCallId: string) => void;
  onConfirmDecision?: (toolCallId: string, approved: boolean) => void;
}

export const MessageItem: React.FC<MessageItemProps> = ({
  message,
  onRetryTool,
  onConfirmDecision,
}) => {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex gap-3 sm:gap-4 py-4 px-2 sm:px-4 rounded-2xl transition-all ${
        isUser ? "bg-slate-900/30 ml-auto max-w-2xl" : "bg-transparent w-full"
      }`}
    >
      {/* Avatar */}
      <div
        className={`h-8 w-8 rounded-xl flex items-center justify-center shrink-0 shadow-md ${
          isUser
            ? "bg-slate-800 text-slate-200 border border-slate-700"
            : "bg-blue-600/20 text-blue-400 border border-blue-500/30"
        }`}
      >
        {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4.5 w-4.5" />}
      </div>

      {/* Message Content & Tools */}
      <div className="flex-1 space-y-3 min-w-0">
        {/* Role Name */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-300">
            {isUser ? "You" : "AI Assistant"}
          </span>
          <span className="text-[10px] text-slate-400">
            {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </span>
        </div>

        {/* Text Content */}
        {message.content && (
          <div className="text-sm text-slate-200 leading-relaxed whitespace-pre-wrap">
            {message.content}
          </div>
        )}

        {/* Tool Invocations Lifecycle Dispatcher */}
        {message.toolInvocations && message.toolInvocations.length > 0 && (
          <div className="space-y-4 pt-1">
            {message.toolInvocations.map((invocation) => (
              <ToolLifecycleCard
                key={invocation.toolCallId}
                invocation={invocation}
                onRetry={() => onRetryTool && onRetryTool(invocation.toolCallId)}
                onConfirmDecision={(approved) =>
                  onConfirmDecision && onConfirmDecision(invocation.toolCallId, approved)
                }
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

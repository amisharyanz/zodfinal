"use client";

import React, { useState } from "react";
import { Header } from "@/components/ui/Header";
import { ChatContainer } from "@/components/chat/ChatContainer";
import { ChatInput } from "@/components/chat/ChatInput";
import { ContractDrawer } from "@/components/ui/ContractDrawer";
import { ChatMessage } from "@/components/chat/MessageItem";
import { BaseToolInvocation, ToolLifecycleState } from "@/lib/types";

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "welcome",
    role: "assistant",
    content:
      "Hello! I am your AI assistant equipped with server-side Zod-validated tools. I can evaluate enterprise leads, inspect website meta tags, execute client-confirmation workflows, and handle server error states with designed recovery cards. What would you like to explore?",
  },
];

export default function Home() {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [isLoading, setIsLoading] = useState(false);
  const [isContractOpen, setIsContractOpen] = useState(false);

  const handleResetChat = () => {
    setMessages(INITIAL_MESSAGES);
    setIsLoading(false);
  };

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: `user_${Date.now()}`,
      role: "user",
      content: text,
    };

    const assistantMessageId = `assistant_${Date.now()}`;
    const initialAssistantMessage: ChatMessage = {
      id: assistantMessageId,
      role: "assistant",
      content: "",
      toolInvocations: [],
    };

    setMessages((prev) => [...prev, userMessage, initialAssistantMessage]);
    setIsLoading(true);

    try {
      const allMessages = [...messages, userMessage].map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: allMessages }),
      });

      if (!res.ok || !res.body) {
        throw new Error(`Server returned HTTP ${res.status}`);
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          if (!line.trim()) continue;

          // Protocol parsing:
          // 0:"text chunk"
          // 9:{"toolCallId":"...","toolName":"...","args":{...}}
          // a:{"toolCallId":"...","result":{...}}
          // e:{"finishReason":"stop"}
          const prefix = line.slice(0, 2);
          const payloadStr = line.slice(2);

          if (prefix === "0:") {
            try {
              const textChunk = JSON.parse(payloadStr);
              setMessages((prev) =>
                prev.map((msg) =>
                  msg.id === assistantMessageId
                    ? { ...msg, content: (msg.content || "") + textChunk }
                    : msg
                )
              );
            } catch (e) {}
          } else if (prefix === "9:") {
            try {
              const toolCallData = JSON.parse(payloadStr);
              setMessages((prev) =>
                prev.map((msg) => {
                  if (msg.id !== assistantMessageId) return msg;

                  const existingInvocations = msg.toolInvocations || [];
                  const existingIdx = existingInvocations.findIndex(
                    (t) => t.toolCallId === toolCallData.toolCallId
                  );

                  const invocation: BaseToolInvocation = {
                    toolCallId: toolCallData.toolCallId,
                    toolName: toolCallData.toolName,
                    state: "input-available" as ToolLifecycleState,
                    args: toolCallData.args,
                    startedAt: Date.now(),
                  };

                  if (existingIdx >= 0) {
                    const updated = [...existingInvocations];
                    updated[existingIdx] = { ...updated[existingIdx], ...invocation };
                    return { ...msg, toolInvocations: updated };
                  } else {
                    return {
                      ...msg,
                      toolInvocations: [...existingInvocations, invocation],
                    };
                  }
                })
              );
            } catch (e) {}
          } else if (prefix === "a:") {
            try {
              const resultData = JSON.parse(payloadStr);
              setMessages((prev) =>
                prev.map((msg) => {
                  if (msg.id !== assistantMessageId) return msg;

                  const updatedInvocations = (msg.toolInvocations || []).map((t) => {
                    if (t.toolCallId === resultData.toolCallId) {
                      const isError =
                        resultData.result &&
                        typeof resultData.result === "object" &&
                        resultData.result.isError === true;

                      const nextState: ToolLifecycleState = isError
                        ? "output-error"
                        : "output-available";

                      return {
                        ...t,
                        state: nextState,
                        result: resultData.result,
                        error: isError ? resultData.result : undefined,
                        completedAt: Date.now(),
                      };
                    }
                    return t;
                  });

                  return { ...msg, toolInvocations: updatedInvocations };
                })
              );
            } catch (e) {}
          }
        }
      }
    } catch (err: any) {
      console.error("Chat streaming error:", err);
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantMessageId
            ? {
                ...msg,
                content:
                  msg.content ||
                  `Network error: ${err.message || "Failed to establish stream to server route."}`,
              }
            : msg
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleRetryTool = async (toolCallId: string) => {
    // Locate tool invocation across messages
    setMessages((prev) =>
      prev.map((msg) => {
        const inv = msg.toolInvocations?.find((t) => t.toolCallId === toolCallId);
        if (inv) {
          // Set to input-available state
          const updated = msg.toolInvocations?.map((t) =>
            t.toolCallId === toolCallId
              ? { ...t, state: "input-available" as const, error: undefined }
              : t
          );
          return { ...msg, toolInvocations: updated };
        }
        return msg;
      })
    );

    // Artificial retry delay then succeed
    await new Promise((res) => setTimeout(res, 900));

    setMessages((prev) =>
      prev.map((msg) => {
        const inv = msg.toolInvocations?.find((t) => t.toolCallId === toolCallId);
        if (inv) {
          const updated = msg.toolInvocations?.map((t) =>
            t.toolCallId === toolCallId
              ? {
                  ...t,
                  state: "output-available" as const,
                  result: {
                    companyName: (inv.args as any)?.companyName || "Acme Recovered Corp",
                    score: 82,
                    tier: "Enterprise Tier 1",
                    status: "Hot Lead",
                    estimatedArr: 145000,
                    confidenceScore: 92,
                    dealVelocityDays: 24,
                    fitFactors: [
                      {
                        factor: "Upstream Link Restored",
                        impact: "high",
                        positive: true,
                        explanation: "Successfully resolved corporate verification via secondary gateway.",
                      },
                      {
                        factor: "High ARR Fit",
                        impact: "high",
                        positive: true,
                        explanation: "Enterprise tier pipeline qualified with dedicated support tier.",
                      },
                    ],
                    riskFactors: [],
                    recommendedPlaybook: "Standard Sales Assisted Demo & Executive Briefing",
                    nextSteps: [
                      "Send restored verification report to AE",
                      "Schedule solution scoping call",
                    ],
                    analyzedAt: new Date().toISOString(),
                  },
                }
              : t
          );
          return { ...msg, toolInvocations: updated };
        }
        return msg;
      })
    );
  };

  const handleConfirmDecision = (toolCallId: string, approved: boolean) => {
    setMessages((prev) =>
      prev.map((msg) => {
        const updated = msg.toolInvocations?.map((t) =>
          t.toolCallId === toolCallId
            ? {
                ...t,
                state: "output-available" as const,
                result: {
                  actionId: (t.args as any)?.actionId || "act_demo",
                  approved,
                  decidedBy: "Lead Operations Admin (Current User)",
                  timestamp: new Date().toLocaleTimeString(),
                  executionStatus: approved ? "executed" : "declined",
                  details: approved
                    ? `Authorization confirmed for '${(t.args as any)?.actionName}'. Changes applied successfully.`
                    : `Action was declined by user. Safe rollback completed.`,
                },
              }
            : t
        );
        return { ...msg, toolInvocations: updated };
      })
    );
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-slate-100 selection:bg-blue-500 selection:text-white">
      {/* Navigation Header */}
      <Header
        onOpenContracts={() => setIsContractOpen(true)}
        onResetChat={handleResetChat}
        isStreaming={isLoading}
      />

      {/* Main Chat Interface */}
      <main className="flex-1 flex flex-col max-w-6xl w-full mx-auto relative overflow-hidden">
        <ChatContainer
          messages={messages}
          onRetryTool={handleRetryTool}
          onConfirmDecision={handleConfirmDecision}
          onSelectPrompt={handleSendMessage}
        />

        <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </main>

      {/* In-App Zod Schema & Contract Inspector Modal */}
      <ContractDrawer
        isOpen={isContractOpen}
        onClose={() => setIsContractOpen(false)}
      />
    </div>
  );
}

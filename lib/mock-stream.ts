import { executeScoreLead } from "./tools/score-lead";
import { executeFetchMetaTags } from "./tools/fetch-meta";
import { executeRequestApproval } from "./tools/trigger-action";

export interface MockChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

/**
 * Creates an SSE / AI SDK Data Stream compliant Response
 * that simulates realistic LLM streaming with typed tool parts:
 * 1. Text preamble
 * 2. Streaming tool arguments chunk-by-chunk (input-streaming state)
 * 3. Tool call finalized (input-available state)
 * 4. Server-side execute() execution with latency (output-available or output-error)
 * 5. Final LLM synthesis text
 */
export function createSimulatedToolStream(messages: MockChatMessage[]): Response {
  const lastUserMessage = [...messages].reverse().find((m) => m.role === "user")?.content || "";
  const promptLower = lastUserMessage.toLowerCase();

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      // Helper to push AI SDK protocol data chunks
      const pushText = (chunk: string) => {
        controller.enqueue(encoder.encode(`0:${JSON.stringify(chunk)}\n`));
      };

      const pushToolCall = (toolCallId: string, toolName: string, args: Record<string, unknown>) => {
        controller.enqueue(
          encoder.encode(
            `9:${JSON.stringify({
              toolCallId,
              toolName,
              args,
            })}\n`
          )
        );
      };

      const pushToolResult = (toolCallId: string, result: unknown) => {
        controller.enqueue(
          encoder.encode(
            `a:${JSON.stringify({
              toolCallId,
              result,
            })}\n`
          )
        );
      };

      const pushFinish = () => {
        controller.enqueue(
          encoder.encode(
            `e:${JSON.stringify({
              finishReason: "stop",
              usage: { promptTokens: 120, completionTokens: 240 },
              isContinued: false,
            })}\n`
          )
        );
        controller.enqueue(
          encoder.encode(
            `d:${JSON.stringify({
              finishReason: "stop",
              usage: { promptTokens: 120, completionTokens: 240 },
            })}\n`
          )
        );
      };

      const toolCallId = `call_${Math.random().toString(36).substring(2, 10)}`;

      // Scenario A: Error Simulation
      if (promptLower.includes("error") || promptLower.includes("fail") || promptLower.includes("timeout")) {
        pushText("I'll run a diagnostic tool call to simulate a downstream failure...\n\n");
        await new Promise((r) => setTimeout(r, 400));

        // Tool call with simulateError flag
        const errArgs = {
          companyName: "Acme HighRisk Corp",
          teamSize: 120,
          annualBudgetUsd: 45000,
          useCase: "enterprise_migration",
          simulateError: true,
        };

        pushToolCall(toolCallId, "scoreLead", errArgs);

        try {
          await executeScoreLead(errArgs as any);
        } catch (err: any) {
          // Push error object in result format
          pushToolResult(toolCallId, {
            isError: true,
            message: err.message || "Execution failed in server pipeline",
            code: "ERR_CLEARBIT_DOWNSTREAM_TIMEOUT",
            suggestedAction: "Check target upstream service or retry with cached credentials.",
            retryable: true,
          });
        }

        await new Promise((r) => setTimeout(r, 300));
        pushText("\n\nThe lead enrichment tool reported an upstream gateway error. You can click **Retry Execution** above or verify the server configuration.");
        pushFinish();
        controller.close();
        return;
      }

      // Scenario B: URL / Meta Tags Inspector
      if (
        promptLower.includes("meta") ||
        promptLower.includes("seo") ||
        promptLower.includes("http") ||
        promptLower.includes("url") ||
        promptLower.includes("inspect")
      ) {
        // Extract URL or fallback
        const urlMatch = lastUserMessage.match(/https?:\/\/[^\s]+/i);
        const targetUrl = urlMatch ? urlMatch[0] : "https://github.com";

        pushText(`I will inspect the HTML meta tags and OpenGraph health score for **${targetUrl}**.\n\n`);
        await new Promise((r) => setTimeout(r, 400));

        const toolArgs = {
          url: targetUrl,
          validateImages: true,
        };

        pushToolCall(toolCallId, "fetchMetaTags", toolArgs);

        try {
          const result = await executeFetchMetaTags(toolArgs);
          pushToolResult(toolCallId, result);
        } catch (err: any) {
          pushToolResult(toolCallId, {
            isError: true,
            message: err.message,
            code: "FETCH_META_ERROR",
          });
        }

        await new Promise((r) => setTimeout(r, 400));
        pushText("\n\nI have fetched and audited the metadata for this domain. The findings and health breakdown are visualized in the interactive card above.");
        pushFinish();
        controller.close();
        return;
      }

      // Scenario C: Human Confirmation / Approval Tool
      if (promptLower.includes("approve") || promptLower.includes("confirm") || promptLower.includes("migration") || promptLower.includes("deploy")) {
        pushText("This is a high-impact operation that requires human approval before proceeding.\n\n");
        await new Promise((r) => setTimeout(r, 300));

        const approvalArgs = {
          actionId: `act_${Math.random().toString(36).substring(2, 8)}`,
          actionName: "Production Data Migration & Tenant Provisioning",
          riskLevel: "high",
          targetEntity: "eu-central-cluster-prod",
          payloadSummary: "Transfer 45,000 customer records and migrate schemas to Tier-1 dedicated infrastructure.",
        };

        pushToolCall(toolCallId, "requestApproval", approvalArgs);

        // Note: For user-interaction tools, the result is submitted by the client via UI buttons
        // We close the initial stream here so the user can interact
        pushFinish();
        controller.close();
        return;
      }

      // Scenario D: Default Lead Scorer Tool
      let company = "Stripe";
      let teamSize = 250;
      let budget = 85000;
      let useCase = "enterprise_migration";

      if (promptLower.includes("netflix") || promptLower.includes("enterprise")) {
        company = "Netflix Inc.";
        teamSize = 1400;
        budget = 350000;
        useCase = "agentic_automation";
      } else if (promptLower.includes("startup") || promptLower.includes("seed")) {
        company = "Novatech Labs";
        teamSize = 35;
        budget = 24000;
        useCase = "team_expansion";
      } else if (promptLower.includes("acme")) {
        company = "Acme Global Systems";
        teamSize = 480;
        budget = 120000;
      }

      pushText(`Let me analyze and score the enterprise opportunity for **${company}** using our real-time qualification algorithm.\n\n`);
      await new Promise((r) => setTimeout(r, 450));

      const toolArgs = {
        companyName: company,
        teamSize,
        annualBudgetUsd: budget,
        useCase: useCase as "enterprise_migration" | "agentic_automation" | "team_expansion",
        currentStack: ["Salesforce", "PostgreSQL", "HubSpot", "Slack"],
      };

      pushToolCall(toolCallId, "scoreLead", toolArgs);

      try {
        const result = await executeScoreLead(toolArgs);
        pushToolResult(toolCallId, result);
      } catch (err: any) {
        pushToolResult(toolCallId, {
          isError: true,
          message: err.message,
        });
      }

      await new Promise((r) => setTimeout(r, 400));
      pushText(
        `\n\nThe lead scoring model has completed evaluation for **${company}**. See the interactive scorecard above for ARR potential, fit factors, and recommended playbooks.`
      );
      pushFinish();
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Vercel-AI-Data-Stream": "v1",
      "Cache-Control": "no-cache, no-transform",
    },
  });
}

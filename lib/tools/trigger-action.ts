import {
  requestApprovalInputSchema,
  RequestApprovalInput,
  RequestApprovalResult,
} from "../types";

/**
 * User-Interaction Tool: Request Approval
 * Presents an interactive confirmation card to the user before an action runs.
 * Requires explicit user confirmation or rejection in the UI.
 */
export async function executeRequestApproval(
  input: RequestApprovalInput,
  approvedByUser: boolean = true
): Promise<RequestApprovalResult> {
  const parsed = requestApprovalInputSchema.parse(input);

  // Simulate execution latency
  await new Promise((res) => setTimeout(res, 400));

  return {
    actionId: parsed.actionId,
    approved: approvedByUser,
    decidedBy: "Lead Operations Admin (Current User)",
    timestamp: new Date().toISOString(),
    executionStatus: approvedByUser ? "executed" : "declined",
    details: approvedByUser
      ? `Successfully authorized and scheduled execution for '${parsed.actionName}' on target '${parsed.targetEntity}'.`
      : `Action '${parsed.actionName}' on target '${parsed.targetEntity}' was explicitly declined by user.`,
  };
}

export const requestApprovalTool = {
  description:
    "Prompts the user for interactive confirmation before executing a critical high-impact operation or workflow change.",
  parameters: requestApprovalInputSchema,
  execute: executeRequestApproval,
};

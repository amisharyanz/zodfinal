# AI Server-Side Tools & Typed Lifecycle UI Showcase

A production-grade Next.js application implementing **AI server-side tools defined with Zod schemas**, rendering the complete **4-part tool lifecycle state machine** with distinct visual treatments and rich interactive components.

---

## 🌟 Key Capabilities & Evaluation Highlights

1. **Typed Zod Schemas with Server `execute` Functions**:
   - `scoreLead`: Analyzes prospective enterprise accounts, calculating composite qualification scores, predicted ARR, fit factors, risk assessments, and sales playbooks.
   - `fetchMetaTags`: Crawls and audits web URLs, parsing OpenGraph, Twitter Cards, SEO tags, TTFB performance, and computing an SEO health score.
   - `requestApproval`: User-interaction tool pausing execution for human approval before executing critical workflows.
2. **Distinct Visual Treatments for All 4 Tool Part States**:
   - **State 1 (`input-streaming`)**: Real-time parameter streaming animation with live JSON token parser and skeleton shimmer. Answers: *"What is the AI preparing to do?"*
   - **State 2 (`input-available`)**: Execution status card with finalized argument chips, elapsed millisecond counter, and server spinner. Answers: *"What parameters were received and what server function is running?"*
   - **State 3 (`output-available`)**: Smooth 200ms morph transition into interactive UI components (Lead Scorecard, OG Social Preview Card, Findings Audit Table). Answers: *"What data came back?"*
   - **State 4 (`output-error`)**: Designed, non-crashing failure view with error code, explanation, recommended recovery plan, parameter inspection, and an interactive **Retry Tool** button. Answers: *"What went wrong and how do I fix it?"*
3. **No Raw JSON Dumps**: Every tool result is transformed into a custom-designed component.
4. **Interactive In-App Schema Inspector**: Click **Inspect Contracts** in the top navigation bar to view real-time Zod schemas and TypeScript interfaces.

---

## 🛠️ Tool Contracts & Schema Definitions

### 1. `scoreLead` (Server Tool)

Evaluates prospective leads using quantitative metrics and company profiles.

- **Tool Definition File**: [`lib/tools/score-lead.ts`](file:///home/aryan/Documents/zod-ui/lib/tools/score-lead.ts)
- **Zod Input Schema**:
  ```ts
  import { z } from "zod";

  export const scoreLeadInputSchema = z.object({
    companyName: z.string().describe("Name of the company or prospect"),
    teamSize: z.number().int().positive().describe("Estimated number of employees in the organization"),
    annualBudgetUsd: z.number().describe("Estimated annual software budget in USD (e.g. 50000)"),
    useCase: z.enum(["enterprise_migration", "agentic_automation", "team_expansion"]).describe("Primary initiative or evaluation driver"),
    currentStack: z.array(z.string()).optional().describe("Existing tools or technologies in the current stack"),
    simulateError: z.boolean().optional().describe("Set to true to simulate an intentional downstream server failure")
  });
  ```
- **TypeScript Return Shape**:
  ```ts
  export interface ScoreLeadResult {
    companyName: string;
    score: number; // 0 to 100
    tier: "Enterprise Tier 1" | "Growth Tier 2" | "Standard Tier 3" | "Unqualified";
    status: "Hot Lead" | "Warm Opportunity" | "Nurture" | "Disqualified";
    estimatedArr: number;
    confidenceScore: number;
    dealVelocityDays: number;
    fitFactors: {
      factor: string;
      impact: "high" | "medium" | "low";
      positive: boolean;
      explanation: string;
    }[];
    riskFactors: string[];
    recommendedPlaybook: string;
    nextSteps: string[];
    analyzedAt: string;
  }
  ```

---

### 2. `fetchMetaTags` (Server Tool)

Crawls target URLs and parses HTML metadata, OpenGraph tags, and SEO tags.

- **Tool Definition File**: [`lib/tools/fetch-meta.ts`](file:///home/aryan/Documents/zod-ui/lib/tools/fetch-meta.ts)
- **Zod Input Schema**:
  ```ts
  export const fetchMetaTagsInputSchema = z.object({
    url: z.string().url().describe("Target URL to fetch, parse, and validate metadata tags for"),
    simulateError: z.boolean().optional().describe("Set to true to simulate an intentional network/DNS resolution error")
  });
  ```
- **TypeScript Return Shape**:
  ```ts
  export interface MetaTagsResult {
    url: string;
    domain: string;
    title?: string;
    description?: string;
    ogImage?: string;
    canonical?: string;
    twitterCard?: string;
    favicon?: string;
    healthScore: number; // 0-100
    passedChecks: number;
    totalChecks: number;
    missingTags: string[];
    warnings: string[];
    tags: {
      name: string;
      property?: string;
      content: string;
      status: "valid" | "warning" | "missing";
      recommendation?: string;
    }[];
    performance: {
      ttfbMs: number;
      contentType: string;
      statusCode: number;
      sslSecure: boolean;
    };
    inspectedAt: string;
  }
  ```

---

### 3. `requestApproval` (Client / Human-in-the-Loop Interaction Tool)

Pauses workflow execution and renders an approval dialog for human authorization before executing critical mutations.

- **Tool Definition File**: [`lib/tools/trigger-action.ts`](file:///home/aryan/Documents/zod-ui/lib/tools/trigger-action.ts)
- **Zod Input Schema**:
  ```ts
  export const requestApprovalInputSchema = z.object({
    actionId: z.string().describe("Unique identifier for this action"),
    actionName: z.string().describe("Human readable title of the requested action"),
    riskLevel: z.enum(["low", "medium", "high", "critical"]).describe("Security / risk assessment level"),
    targetEntity: z.string().describe("The recipient, database record, or resource affected"),
    payloadSummary: z.string().describe("Detailed summary of what will be executed once approved")
  });
  ```
- **TypeScript Return Shape**:
  ```ts
  export interface RequestApprovalResult {
    actionId: string;
    approved: boolean;
    decidedBy: string;
    timestamp: string;
    executionStatus: "executed" | "declined";
    details: string;
  }
  ```

---

## 🔄 The 4-Stage Tool Lifecycle State Machine

```mermaid
stateDiagram-v2
    [*] --> InputStreaming: LLM initiates tool call
    InputStreaming --> InputAvailable: Parameters finalized
    InputAvailable --> OutputAvailable: execute() returns data
    InputAvailable --> OutputError: execute() throws error
    OutputError --> InputAvailable: User clicks "Retry Tool"
    OutputAvailable --> [*]
```

| State | Visual Treatment | Trigger / Purpose |
| :--- | :--- | :--- |
| **1. `input-streaming`** | Purple badge, pulsing skeleton, streaming JSON preview | Displays parameter tokens as the model generates them. |
| **2. `input-available`** | Blue badge, spinning loader, parameter chips, latency counter | Server `execute()` function is actively running. |
| **3. `output-available`** | Emerald badge, morph crossfade transition, rich UI card | Renders `<LeadScoreResult />`, `<MetaTagsResultCard />`, or `<ConfirmationCard />`. |
| **4. `output-error`** | Crimson badge, error code alert, diagnosis, retry button | Graceful failure recovery without crashing. |

---

## 🚀 Quickstart & Local Verification

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build & Typecheck
```bash
npm run build
```

---

## 📁 Project Architecture

```
zod-ui/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts         # Server-side tool execution & AI streaming endpoint
│   ├── globals.css              # Custom HSL tokens, animations, and transitions
│   ├── layout.tsx               # Root layout & SEO metadata
│   └── page.tsx                 # Main chat interface with tool state dispatcher
├── components/
│   ├── chat/
│   │   ├── ChatContainer.tsx    # Message history & evaluation guide
│   │   ├── ChatInput.tsx        # Dynamic prompt suggestions & input bar
│   │   └── MessageItem.tsx      # Message bubbles & tool dispatcher
│   ├── tools/
│   │   ├── ToolLifecycleCard.tsx # Universal 4-state lifecycle container
│   │   ├── LeadScoreResult.tsx  # Rich Lead Scorecard component
│   │   ├── MetaTagsResult.tsx   # Visual OpenGraph card & findings table
│   │   ├── ConfirmationCard.tsx # Interactive human approval tool
│   │   └── ToolErrorCard.tsx    # Designed error state with retry
│   └── ui/
│       ├── Header.tsx           # App header & status indicator
│       └── ContractDrawer.tsx   # Interactive live Zod schema viewer
├── lib/
│   ├── tools/
│   │   ├── score-lead.ts        # scoreLead Zod schema + execute function
│   │   ├── fetch-meta.ts        # fetchMetaTags Zod schema + execute function
│   │   └── trigger-action.ts    # requestApproval Zod schema + execute function
│   ├── types.ts                 # TypeScript interfaces & lifecycle states
│   └── mock-stream.ts           # Protocol-compliant streaming engine
└── package.json
```

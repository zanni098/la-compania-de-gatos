export const RUNTIMES = [
  {
    name: "OpenClaw",
    role: "Primary workhorse",
    blurb:
      "Drives most conversational flows and tool use across client deployments. The default runtime for end-to-end agent work.",
  },
  {
    name: "OpenCode",
    role: "Code & automation",
    blurb:
      "Handles code generation, refactors, and developer-facing automation where correctness and structure matter.",
  },
  {
    name: "ClawCode",
    role: "Hybrid runtime",
    blurb:
      "Bridges conversational and coding workloads, used when a task needs both natural dialogue and real code output.",
  },
  {
    name: "Hermes",
    role: "Messaging backbone",
    blurb:
      "Powers async messaging pipelines and webhook-driven integrations across every channel we ship to.",
  },
  {
    name: "Pi",
    role: "Lightweight agent",
    blurb:
      "Fast, focused agent for narrow, high-frequency tasks where latency and cost are the priority.",
  },
] as const;

export const SERVICES = [
  {
    slug: "multi-runtime",
    title: "Multi-runtime agent operations",
    summary:
      "We run five distinct agent runtimes in parallel and match each to the job — so workflows stay fast and resilient if any one runtime underperforms.",
    points: [
      "OpenClaw, OpenCode, ClawCode, Hermes & Pi",
      "Runtime selection per task",
      "Failover & redundancy",
      "Deployed into live client workflows",
    ],
  },
  {
    slug: "orchestration",
    title: "Governed orchestration",
    summary:
      "Using Paperclip, we structure agents like a real organization — roles, reporting lines, and hard limits, not a single runaway chatbot.",
    points: [
      "CEO / CTO / CMO agent roles",
      "Org charts & reporting lines",
      "Budgets & spend ceilings",
      "Governance & oversight rules",
    ],
  },
  {
    slug: "bots",
    title: "Multi-platform bots",
    summary:
      "Conversational and automation bots across the channels your users already live in, engineered for production reliability and security.",
    points: [
      "Telegram, WhatsApp, Discord & Slack",
      "Webhook integrations",
      "HMAC-signed verification",
      "Async messaging pipelines",
    ],
  },
  {
    slug: "mcp",
    title: "Custom MCP tooling",
    summary:
      "We extend agents with bespoke tools and data pipelines via the Model Context Protocol, so they can reach the systems that matter.",
    points: [
      "Custom MCP servers in TypeScript",
      "Apify-powered data collection",
      "Tendem-compatible workflow stack",
      "Standardized tool interfaces",
    ],
  },
  {
    slug: "shopify",
    title: "Shopify e-commerce automation",
    summary:
      "We wire Claude AI directly into the Shopify Admin API — AI-written product listings, instant customer reply drafts, and order-triggered automations, all running on your existing store.",
    points: [
      "AI-generated product descriptions",
      "Claude-drafted customer replies",
      "Order webhook automations",
      "HMAC-verified Shopify webhooks",
    ],
  },
] as const;

export const PLATFORMS = [
  {
    name: "Telegram",
    blurb: "Bot API integrations with rich conversational flows and inline tools.",
  },
  {
    name: "WhatsApp",
    blurb: "Business API messaging with verified, secure, templated delivery.",
  },
  {
    name: "Discord",
    blurb: "Community and ops bots with slash commands and event automation.",
  },
  {
    name: "Slack",
    blurb: "Internal automation and workflow assistants wired into your stack.",
  },
] as const;

export const STACK = [
  "OpenClaw",
  "OpenCode",
  "ClawCode",
  "Hermes",
  "Pi",
  "Paperclip",
  "Claude Code",
  "litellm",
  "Telegram",
  "WhatsApp",
  "Discord",
  "Slack",
  "Supabase",
  "Vertex AI",
  "Shopify",
] as const;

export const STATS = [
  { value: "5", label: "agent runtimes in production" },
  { value: "4", label: "messaging platforms automated" },
  { value: "24/7", label: "autonomous operation" },
  { value: "MCP", label: "custom tooling & data" },
] as const;

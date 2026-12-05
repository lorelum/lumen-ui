export type DemoKind = "agent" | "dashboard";

export const demos = {
  agent: { title: "Agent 工作台", href: "/examples/agent/" },
  dashboard: { title: "Dashboard", href: "/examples/dashboard/" },
} as const;

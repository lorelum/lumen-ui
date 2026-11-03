export const workspace = {
  name: "Northstar",
  description: "把分散的资料整理成清晰的计划与成果。",
  brief: {
    title: "产品上线简报",
    summary: "为团队准备一份简明的发布说明：交代变化、使用价值与下一步。",
    notes: [
      { title: "关注读者", text: "先说明这次更新解决什么问题，再介绍具体变化。" },
      { title: "保留依据", text: "让结论与资料相连，便于团队核对与继续完善。" },
      { title: "清楚交付", text: "用短小的结构组织结果，让每个人都能找到下一步。" },
    ],
  },
} as const;

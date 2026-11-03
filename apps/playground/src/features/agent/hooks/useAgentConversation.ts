import { useCallback, useEffect, useRef, useState } from "react";
import { taskMessages, type AgentTask, type DemoMessage } from "../model/scenarios";

export function useAgentConversation(task: AgentTask, modelName: string) {
  const [messages, setMessages] = useState<DemoMessage[]>(taskMessages[task]);
  const [draft, setDraft] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [generating, setGenerating] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const retryTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stop = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
    setGenerating(false);
  }, []);
  const clearToolRetry = useCallback(() => {
    if (retryTimer.current) clearTimeout(retryTimer.current);
    retryTimer.current = null;
  }, []);
  const reset = useCallback(
    (nextTask: AgentTask) => {
      stop();
      clearToolRetry();
      setMessages(taskMessages[nextTask]);
      setDraft("");
      setFiles([]);
    },
    [clearToolRetry, stop],
  );
  useEffect(() => {
    reset(task);
  }, [reset, task]);
  useEffect(
    () => () => {
      if (timer.current) clearInterval(timer.current);
      clearToolRetry();
    },
    [clearToolRetry],
  );
  const send = () => {
    if (generating || (!draft.trim() && files.length === 0)) return;
    const id = crypto.randomUUID();
    const question = draft.trim();
    const response = `**${modelName}**

收到${question ? `「${question}」` : "你的附件"}。\n\n这是一段本地演示回复：先确认目标，再整理资料，最后保留可执行的下一步。可以继续输入，或在生成过程中停止。`;
    const chunks = response.match(/.{1,5}|\n/g) ?? [];
    let position = 0;
    setMessages((previous) => [
      ...previous,
      {
        id: `${id}-user`,
        from: "user",
        content: question,
        attachments: files.map((file) => ({ name: file.name, type: file.type, size: file.size })),
      },
      { id, from: "assistant", content: "" },
    ]);
    setDraft("");
    setFiles([]);
    setGenerating(true);
    timer.current = setInterval(() => {
      position += 1;
      const content = chunks.slice(0, position).join("");
      setMessages((previous) =>
        previous.map((message) => (message.id === id ? { ...message, content } : message)),
      );
      if (position >= chunks.length) stop();
    }, 70);
  };
  const confirm = (id: string, allow: boolean) => {
    setMessages((previous) => {
      if (
        !previous.some(
          (message) => message.confirmation?.id === id && message.confirmation.status === "pending",
        )
      )
        return previous;
      return [
        ...previous.map((message) =>
          message.confirmation?.id === id
            ? {
                ...message,
                confirmation: {
                  ...message.confirmation,
                  status: allow ? ("allowed" as const) : ("denied" as const),
                },
              }
            : message,
        ),
        {
          id: crypto.randomUUID(),
          from: "assistant" as const,
          content: allow
            ? "模拟发送已完成，发布摘要仍可预览和下载。"
            : "已拒绝模拟发送，发布摘要与产物仍然保留。",
        },
      ];
    });
  };
  const answerQuestion = (id: string, value: string) => {
    setMessages((previous) => {
      const question = previous.find((message) => message.id === id)?.question;
      const option = question?.options.find((option) => option.value === value);
      if (!question || question.answer || !option) return previous;
      return [
        ...previous.map((message) =>
          message.id === id ? { ...message, question: { ...question, answer: value } } : message,
        ),
        { id: crypto.randomUUID(), from: "assistant" as const, content: option.reply },
      ];
    });
  };
  const retryTool = (messageId: string) => {
    const message = messages.find((item) => item.id === messageId);
    if (!message?.tool || message.tool.status !== "failed" || retryTimer.current) return;

    setMessages((previous) =>
      previous.map((item) =>
        item.id === messageId && item.tool?.status === "failed"
          ? {
              ...item,
              tool: {
                ...item.tool,
                status: "running",
                output: "正在重试补充检索……",
              },
            }
          : item,
      ),
    );

    const scheduledRetry = setTimeout(() => {
      if (retryTimer.current !== scheduledRetry) return;
      retryTimer.current = null;
      setMessages((previous) =>
        previous.map((item) =>
          item.id === messageId && item.tool?.status === "running"
            ? {
                ...item,
                tool: {
                  ...item.tool,
                  status: "completed",
                  output: JSON.stringify(
                    {
                      result: "补充检索已恢复，读取到 2 份演示资料",
                      sources: ["Agent 布局约定", "交付核对记录"],
                    },
                    null,
                    2,
                  ),
                },
              }
            : item,
        ),
      );
    }, 800);
    retryTimer.current = scheduledRetry;
  };

  return {
    messages,
    draft,
    setDraft,
    files,
    setFiles,
    generating,
    send,
    stop,
    reset,
    confirm,
    answerQuestion,
    retryTool,
  };
}

import { useCallback, useEffect, useRef, useState } from "react";
import { taskMessages, type AgentTask, type DemoMessage, type DemoPart } from "../model/scenarios";
import type { DemoSettings } from "../model/models";

export interface QueuedPrompt {
  id: string;
  text: string;
  files: File[];
  settings: DemoSettings;
}
export function useAgentConversation(task: AgentTask, settings: DemoSettings) {
  const [messages, setMessages] = useState<DemoMessage[]>(taskMessages[task]);
  const [draft, setDraft] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [generating, setGenerating] = useState(false);
  const [queue, setQueue] = useState<QueuedPrompt[]>([]);
  const [queuePaused, setQueuePaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const retryTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeId = useRef<string | null>(null);
  const clearTimers = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    if (retryTimer.current) clearTimeout(retryTimer.current);
    timer.current = null;
    retryTimer.current = null;
  }, []);
  useEffect(() => clearTimers, [clearTimers]);

  const start = useCallback((prompt: QueuedPrompt) => {
    const id = prompt.id;
    activeId.current = id;
    const response = `已整理「${prompt.text || "附件任务"}」的输入。使用 **${prompt.settings.model.name}**，附件 ${prompt.files.length} 个。\n\n这是本地演示；展示的工具参数与返回值不会发送到外部服务，也不会读取附件内容。`;
    const chunks = response.match(/.{1,5}|\n/g) ?? [];
    let position = 0;
    const input = {
      text: prompt.text,
      files: prompt.files.map((file) => file.name),
      model: prompt.settings.model.id,
    };
    const inputText = JSON.stringify(input, null, 2);
    const assistant: DemoMessage = {
      id,
      from: "assistant",
      parts: [
        {
          id: "reason",
          type: "reasoning",
          reasoning: { type: "raw", text: "", status: "streaming", preview: "text" },
        },
      ],
    };
    setMessages((previous) => [
      ...previous,
      {
        id: `${id}-user`,
        from: "user",
        parts: [
          { id: "text", type: "text", text: prompt.text },
          ...(prompt.files.length
            ? [
                {
                  id: "attachments",
                  type: "attachments" as const,
                  files: prompt.files.map((file) => ({
                    name: file.name,
                    type: file.type,
                    size: file.size,
                  })),
                },
              ]
            : []),
        ],
      },
      assistant,
    ]);
    setGenerating(true);
    timer.current = setInterval(() => {
      position += 1;
      const done = position >= 15 + chunks.length;
      setMessages((previous) =>
        previous.map((message) => {
          if (message.id !== id) return message;
          let parts = message.parts;
          if (position <= 3)
            parts = parts.map((part) =>
              part.id === "reason" && part.type === "reasoning"
                ? {
                    ...part,
                    reasoning: {
                      type: "raw",
                      preview: "text",
                      text: [
                        "先读取",
                        "先读取本次输入，",
                        "先读取本次输入，再核对附件名称与模型配置。",
                      ][position - 1],
                      status: position === 3 ? "completed" : "streaming",
                      durationMs: position === 3 ? 540 : undefined,
                    },
                  }
                : part,
            );
          if (position === 4)
            parts = [
              ...parts,
              { id: "intro", type: "text", text: "已收到任务。先核对本次输入的参数。" },
            ];
          if (position === 5)
            parts = [
              ...parts,
              {
                id: "input",
                type: "tool",
                call: {
                  id: `${id}-input`,
                  toolName: "inspect_input",
                  status: "input-streaming",
                  inputText: inputText.slice(0, Math.ceil(inputText.length / 2)),
                },
              },
            ];
          if (position >= 6 && position <= 9)
            parts = parts.map((part): DemoPart =>
              part.id === "input" && part.type === "tool"
                ? {
                    ...part,
                    call: {
                      ...part.call,
                      inputText,
                      input,
                      status:
                        position === 6
                          ? "input-streaming"
                          : position === 7
                            ? "waiting"
                            : position === 8
                              ? "running"
                              : "completed",
                      ...(position === 9
                        ? {
                            output: {
                              textLength: prompt.text.length,
                              attachments: prompt.files.map((file) => ({
                                name: file.name,
                                bytes: file.size,
                              })),
                              model: prompt.settings.model.name,
                            },
                          }
                        : {}),
                    },
                  }
                : part,
            );
          if (position === 10)
            parts = [
              ...parts,
              {
                id: "checked",
                type: "text",
                text: `参数已返回，附件共 ${prompt.files.length} 个。接下来整理回复。`,
              },
            ];
          if (position === 11)
            parts = [
              ...parts,
              {
                id: "summary",
                type: "reasoning",
                reasoning: {
                  type: "summary",
                  title: "整理输入核对结果",
                  status: "running",
                  text: "按本次发送的配置快照生成回复。",
                },
              },
            ];
          if (position === 14)
            parts = parts.map((part): DemoPart =>
              part.id === "summary" && part.type === "reasoning"
                ? {
                    ...part,
                    reasoning: { ...part.reasoning, status: "completed", durationMs: 540 },
                  }
                : part,
            );
          if (position === 15)
            parts = [...parts, { id: "answer", type: "text", text: "", streaming: true }];
          if (position > 15)
            parts = parts.map((part): DemoPart =>
              part.id === "answer" && part.type === "text"
                ? { ...part, text: chunks.slice(0, position - 15).join(""), streaming: !done }
                : part,
            );
          return { ...message, parts };
        }),
      );
      if (done) {
        if (timer.current) clearInterval(timer.current);
        timer.current = null;
        activeId.current = null;
        setGenerating(false);
      }
    }, 180);
  }, []);

  useEffect(() => {
    if (generating || queuePaused || queue.length === 0) return;
    const [next, ...rest] = queue;
    setQueue(rest);
    start(next);
  }, [generating, queuePaused, queue, start]);

  const send = (intent: "send" | "queue") => {
    if (!draft.trim() && !files.length) return;
    const snapshot = {
      id: crypto.randomUUID(),
      text: draft.trim(),
      files: [...files],
      settings: { ...settings },
    };
    if (intent === "queue") setQueue((previous) => [...previous, snapshot]);
    else start(snapshot);
    setDraft("");
    setFiles([]);
  };
  const stop = () => {
    clearTimers();
    const id = activeId.current;
    activeId.current = null;
    setQueuePaused(true);
    setGenerating(false);
    setMessages((previous) =>
      previous.map((message) =>
        message.id !== id &&
        !message.parts.some(
          (part) =>
            part.type === "tool" &&
            ["input-streaming", "waiting", "running"].includes(part.call.status),
        )
          ? message
          : {
              ...message,
              parts: [
                ...message.parts.map((part): DemoPart => {
                  if (part.type === "text") return { ...part, streaming: false };
                  if (
                    part.type === "reasoning" &&
                    ["waiting", "running", "streaming"].includes(part.reasoning.status)
                  )
                    return { ...part, reasoning: { ...part.reasoning, status: "cancelled" } };
                  if (
                    part.type === "tool" &&
                    ["input-streaming", "waiting", "running"].includes(part.call.status)
                  )
                    return { ...part, call: { ...part.call, status: "cancelled" } };
                  return part;
                }),
                { id: "stopped", type: "text", text: "已停止。草稿和待发任务保留。" },
              ],
            },
      ),
    );
  };
  const reset = (nextTask: AgentTask) => {
    clearTimers();
    activeId.current = null;
    setGenerating(false);
    setQueue([]);
    setQueuePaused(false);
    setMessages(taskMessages[nextTask]);
    setDraft("");
    setFiles([]);
  };
  const confirm = (id: string, allow: boolean) =>
    setMessages((previous) => {
      if (
        !previous.some((message) =>
          message.parts.some(
            (part) => part.id === id && part.type === "confirmation" && part.status === "pending",
          ),
        )
      )
        return previous;
      return [
        ...previous.map((message) => ({
          ...message,
          parts: message.parts.map((part): DemoPart =>
            part.id === id && part.type === "confirmation"
              ? { ...part, status: allow ? "allowed" : "denied" }
              : part,
          ),
        })),
        {
          id: crypto.randomUUID(),
          from: "assistant",
          parts: [
            {
              id: "result",
              type: "text",
              text: allow ? "模拟发送已完成，文件仍可打开与下载。" : "已拒绝模拟发送，原文件保留。",
            },
          ],
        },
      ];
    });
  const answerQuestion = (messageId: string, partId: string, value: string) =>
    setMessages((previous) => {
      const part = previous
        .find((message) => message.id === messageId)
        ?.parts.find((item) => item.id === partId);
      if (part?.type !== "question" || part.question.answer) return previous;
      const option = part.question.options.find((item) => item.value === value);
      if (!option) return previous;
      return [
        ...previous.map((message) =>
          message.id !== messageId
            ? message
            : {
                ...message,
                parts: message.parts.map((item): DemoPart =>
                  item.id === partId && item.type === "question"
                    ? { ...item, question: { ...item.question, answer: value } }
                    : item,
                ),
              },
        ),
        {
          id: crypto.randomUUID(),
          from: "assistant",
          parts: [{ id: "reply", type: "text", text: option.reply }],
        },
      ];
    });
  const retryTool = (messageId: string, partId: string, callId: string) => {
    if (retryTimer.current) return;
    const part = messages
      .find((message) => message.id === messageId)
      ?.parts.find((item) => item.id === partId);
    if (part?.type !== "tool" || part.call.id !== callId || part.call.status !== "failed") return;
    const newId = crypto.randomUUID();
    const { error: _error, output: _output, detail: _detail, ...call } = part.call;
    setMessages((previous) =>
      previous.map((message) =>
        message.id !== messageId
          ? message
          : {
              ...message,
              parts: [
                ...message.parts,
                { id: newId, type: "tool", call: { ...call, id: newId, status: "running" } },
              ],
            },
      ),
    );
    retryTimer.current = setTimeout(() => {
      retryTimer.current = null;
      const links = [
        {
          title: "CSS scroll anchoring",
          url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll_anchoring",
        },
      ];
      setMessages((previous) =>
        previous.map((message) =>
          message.id !== messageId
            ? message
            : {
                ...message,
                parts: message.parts.map((item): DemoPart =>
                  item.id === newId && item.type === "tool"
                    ? {
                        ...item,
                        call: {
                          ...item.call,
                          status: "completed",
                          output: links,
                          detail: { kind: "links", links },
                        },
                      }
                    : item,
                ),
              },
        ),
      );
    }, 800);
  };
  const removeQueued = (id: string) =>
    setQueue((previous) => previous.filter((item) => item.id !== id));
  const editQueued = (id: string) => {
    if (draft.trim() || files.length) return null;
    const item = queue.find((item) => item.id === id);
    if (!item) return null;
    setDraft(item.text);
    setFiles(item.files);
    removeQueued(id);
    return item.settings;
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
    queue,
    queuePaused,
    removeQueued,
    editQueued,
    resumeQueue: () => setQueuePaused(false),
  };
}

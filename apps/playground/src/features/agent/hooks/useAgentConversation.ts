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
    const response = `已整理「${prompt.text || "附件任务"}」的处理方向。\n\n这次输入使用 **${prompt.settings.model.name}**${prompt.settings.reasoning ? `（${prompt.settings.model.reasoning?.options.find((option) => option.value === prompt.settings.reasoning)?.label}）` : ""}，${prompt.settings.permission === "ask" ? "操作前确认" : "工作区操作"}。\n\n这是本地演示，不会读取附件内容或执行命令。你可以继续输入下一条任务、加入队列，或停止当前展示。`;
    const chunks = response.match(/.{1,5}|\n/g) ?? [];
    let position = 0;
    const assistant: DemoMessage = {
      id,
      from: "assistant",
      parts: [
        { id: "intro", type: "text", text: "先确认输入内容和选定配置，再整理结果。" },
        {
          id: "reason",
          type: "reasoning",
          title: "整理任务范围",
          summary: "沿用发送时的配置快照，后续修改只影响下一条输入。",
          status: "running",
        },
        {
          id: "tools",
          type: "tools",
          title: "核对输入与上下文",
          status: "running",
          calls: [
            {
              id: `${id}-input`,
              title: "读取任务说明",
              status: "completed",
              detail: { kind: "text", text: prompt.text || "仅附件输入" },
            },
            {
              id: `${id}-settings`,
              title: "核对模型配置",
              status: "running",
              summary: prompt.settings.model.name,
              detail: { kind: "text", text: "本次发送保留模型、推理档位与权限配置的快照。" },
            },
          ],
        },
        { id: "answer", type: "text", text: "", streaming: true },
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
      const done = position >= chunks.length;
      setMessages((previous) =>
        previous.map((message) =>
          message.id !== id
            ? message
            : {
                ...message,
                parts: message.parts.map((part): DemoPart => {
                  if (part.id === "answer" && part.type === "text")
                    return { ...part, text: chunks.slice(0, position).join(""), streaming: !done };
                  if (done && part.type === "reasoning") return { ...part, status: "completed" };
                  if (done && part.type === "tools")
                    return {
                      ...part,
                      status: "completed",
                      calls: part.calls.map((call) => ({ ...call, status: "completed" })),
                    };
                  return part;
                }),
              },
        ),
      );
      if (done) {
        if (timer.current) clearInterval(timer.current);
        timer.current = null;
        activeId.current = null;
        setGenerating(false);
      }
    }, 65);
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
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
    const id = activeId.current;
    activeId.current = null;
    setQueuePaused(true);
    setGenerating(false);
    setMessages((previous) =>
      previous.map((message) =>
        message.id !== id
          ? message
          : {
              ...message,
              parts: [
                ...message.parts.map((part): DemoPart => {
                  if (part.type === "text") return { ...part, streaming: false };
                  if (part.type === "reasoning" && part.status === "running")
                    return { ...part, status: "cancelled" };
                  if (part.type === "tools")
                    return {
                      ...part,
                      status: "cancelled",
                      calls: part.calls.map((call) =>
                        call.status === "running" ? { ...call, status: "cancelled" } : call,
                      ),
                    };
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
    if (part?.type !== "tools") return;
    const call = part.calls.find((item) => item.id === callId);
    if (call?.status !== "failed") return;
    const newId = crypto.randomUUID();
    const update = (transform: (part: Extract<DemoPart, { type: "tools" }>) => DemoPart) =>
      setMessages((previous) =>
        previous.map((message) =>
          message.id !== messageId
            ? message
            : {
                ...message,
                parts: message.parts.map((item) =>
                  item.id === partId && item.type === "tools" ? transform(item) : item,
                ),
              },
        ),
      );
    update((group) => ({
      ...group,
      status: "running",
      calls: [
        ...group.calls,
        {
          ...call,
          id: newId,
          title: `重试：${call.title}`,
          status: "running",
          summary: "正在执行本地重试演示",
        },
      ],
    }));
    retryTimer.current = setTimeout(() => {
      retryTimer.current = null;
      update((group) => ({
        ...group,
        status: "completed",
        calls: group.calls.map((item) =>
          item.id === newId
            ? {
                ...item,
                status: "completed",
                summary: "补充检索恢复",
                detail: { kind: "text", text: "补充资料已返回。原失败记录保留，可对照检查。" },
              }
            : item,
        ),
      }));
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

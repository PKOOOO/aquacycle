"use client";

import { useEffect, useRef, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

const SUGGESTIONS = [
  "How do I set up a rain barrel at home?",
  "Is harvested rainwater safe to drink?",
  "What is greywater and how can I reuse it?",
  "How much water can I save by harvesting rain?",
];

function messageText(message: UIMessage): string {
  return message.parts
    .map((p) => (p.type === "text" ? p.text : ""))
    .join("");
}

export function ChatClient({
  initialMessages,
  conversationId,
}: {
  initialMessages: UIMessage[];
  conversationId?: string;
}) {
  // Stable id for the whole session: the loaded conversation, or a fresh one for
  // a new chat. `key` on this component guarantees it's fixed per conversation,
  // so every message in a session is saved under the same conversation.
  const [cid] = useState(() => conversationId ?? crypto.randomUUID());

  const { messages, sendMessage, status } = useChat({
    messages: initialMessages,
    transport: new DefaultChatTransport({
      api: "/api/chat",
      body: { conversationId: cid },
    }),
  });
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const isBusy = status === "submitted" || status === "streaming";

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, status]);

  function submit(text: string) {
    const trimmed = text.trim();
    if (!trimmed || isBusy) return;
    sendMessage({ text: trimmed });
    setInput("");
  }

  const isEmpty = messages.length === 0;

  return (
    // Full-screen chat: fills all remaining height below the nav.
    <main className="flex flex-1 flex-col bg-gradient-to-b from-aqua-50 to-background">
      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4">
        {/* Conversation area */}
        <div className="flex-1 overflow-y-auto py-8">
          {isEmpty ? (
            <div className="flex h-full flex-col items-center justify-center gap-6 text-center">
              <div className="text-6xl">💧</div>
              <div>
                <h1 className="text-3xl font-bold text-aqua-900">
                  Hi, I&apos;m AquaBot
                </h1>
                <p className="mt-2 max-w-md text-aqua-700/80">
                  Ask me anything about rainwater harvesting, recycling, and
                  water conservation.
                </p>
              </div>
              <div className="grid w-full max-w-xl gap-3 sm:grid-cols-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => submit(s)}
                    className="rounded-xl border border-aqua-200 bg-white p-4 text-left text-sm font-medium text-aqua-800 shadow-sm transition hover:border-aqua-300 hover:bg-aqua-50"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={
                    m.role === "user" ? "flex justify-end" : "flex justify-start"
                  }
                >
                  <div
                    className={
                      m.role === "user"
                        ? "max-w-[80%] whitespace-pre-wrap rounded-2xl rounded-br-md bg-aqua-500 px-4 py-3 text-white shadow-sm"
                        : "max-w-[85%] rounded-2xl rounded-bl-md border border-aqua-100 bg-white px-4 py-3 text-aqua-900 shadow-sm"
                    }
                  >
                    {m.role === "assistant" ? (
                      <>
                        <span className="mb-1 block text-xs font-semibold text-aqua-500">
                          💧 AquaBot
                        </span>
                        <div className="aqua-prose">
                          <Markdown remarkPlugins={[remarkGfm]}>
                            {messageText(m)}
                          </Markdown>
                        </div>
                      </>
                    ) : (
                      <span className="whitespace-pre-wrap">
                        {messageText(m)}
                      </span>
                    )}
                  </div>
                </div>
              ))}
              {status === "submitted" && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-md border border-aqua-100 bg-white px-4 py-3 text-aqua-400 shadow-sm">
                    AquaBot is thinking…
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>
          )}
        </div>

        {/* Composer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit(input);
          }}
          className="sticky bottom-0 mb-4 flex items-end gap-2 rounded-2xl border border-aqua-200 bg-white p-2 shadow-lg"
        >
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                submit(input);
              }
            }}
            rows={1}
            placeholder="Ask AquaBot about water conservation…"
            className="max-h-40 flex-1 resize-none bg-transparent px-3 py-2.5 text-aqua-900 outline-none placeholder:text-aqua-400"
          />
          <button
            type="submit"
            disabled={isBusy || !input.trim()}
            className="rounded-xl bg-aqua-500 px-5 py-2.5 font-semibold text-white shadow-sm transition hover:bg-aqua-600 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Send
          </button>
        </form>
      </div>
    </main>
  );
}

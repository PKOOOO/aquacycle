import { auth } from "@clerk/nextjs/server";
import type { UIMessage } from "ai";
import { prisma } from "@/lib/prisma";
import { ChatClient } from "@/components/chat-client";

export default async function ChatPage({
  searchParams,
}: {
  searchParams: Promise<{ c?: string }>;
}) {
  const { c: conversationId } = await searchParams;
  const { userId } = await auth();

  let initialMessages: UIMessage[] = [];
  let activeConversationId: string | undefined;

  if (userId && conversationId) {
    const conversation = await prisma.conversation.findFirst({
      where: { id: conversationId, clerkUserId: userId },
      include: { messages: { orderBy: { createdAt: "asc" } } },
    });

    if (conversation) {
      activeConversationId = conversation.id;
      initialMessages = conversation.messages.map((m) => ({
        id: m.id,
        role: m.role === "assistant" ? "assistant" : "user",
        parts: [{ type: "text", text: m.content }],
      }));
    }
  }

  return (
    <ChatClient
      key={activeConversationId ?? "new"}
      initialMessages={initialMessages}
      conversationId={activeConversationId}
    />
  );
}

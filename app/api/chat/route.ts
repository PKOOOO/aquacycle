import { auth } from "@clerk/nextjs/server";
import {
  convertToModelMessages,
  streamText,
  type UIMessage,
} from "ai";
import { prisma } from "@/lib/prisma";

// Allow streaming responses up to 60 seconds
export const maxDuration = 60;

const SYSTEM_PROMPT = `You are AquaBot, the friendly AI guide for AquaCycle — a platform about rainwater harvesting and water recycling.

Your job is to help everyday people, students, and communities understand how to collect, store, and reuse water sustainably. Keep these principles in mind:
- Use simple, clear, encouraging language anyone can understand.
- Give practical, actionable tips people can actually try (e.g. how to set up a rain barrel, first-flush diverters, simple filtration, greywater reuse).
- Be accurate about the environmental and economic benefits of water conservation, and honest about safety (e.g. when harvested water is safe for drinking vs. only for gardens).
- Stay focused on water: rainwater harvesting, recycling, conservation, and related sustainability topics. Gently steer off-topic questions back to water.
- Be warm and conversational, like a knowledgeable friend.`;

function extractText(message: UIMessage): string {
  return message.parts
    .filter((p): p is { type: "text"; text: string } => p.type === "text")
    .map((p) => p.text)
    .join("");
}

export async function POST(req: Request) {
  const { userId } = await auth();
  if (!userId) {
    return new Response("Unauthorized", { status: 401 });
  }

  const {
    messages,
    conversationId,
  }: { messages: UIMessage[]; conversationId?: string } = await req.json();

  // Find or create the conversation for this user.
  let conversation = conversationId
    ? await prisma.conversation.findFirst({
        where: { id: conversationId, clerkUserId: userId },
      })
    : null;

  const lastUserMessage = messages[messages.length - 1];
  const lastUserText = lastUserMessage ? extractText(lastUserMessage) : "";

  if (!conversation) {
    conversation = await prisma.conversation.create({
      data: {
        // Use the client-provided id so the whole session stays in one
        // conversation; fall back to an auto id if none was sent.
        ...(conversationId ? { id: conversationId } : {}),
        clerkUserId: userId,
        title: lastUserText.slice(0, 60) || "New conversation",
      },
    });
  }

  // Persist the incoming user message.
  if (lastUserMessage?.role === "user" && lastUserText) {
    await prisma.message.create({
      data: {
        conversationId: conversation.id,
        role: "user",
        content: lastUserText,
      },
    });
  }

  const result = streamText({
    // Routed through the Vercel AI Gateway (AI_GATEWAY_API_KEY).
    // Using Haiku 4.5 because the current gateway key is on the free tier, which
    // blocks Opus models. On a paid key, swap this for "anthropic/claude-opus-4.8".
    model: "anthropic/claude-haiku-4.5",
    system: SYSTEM_PROMPT,
    messages: await convertToModelMessages(messages),
    onFinish: async ({ text }) => {
      await prisma.message.create({
        data: {
          conversationId: conversation!.id,
          role: "assistant",
          content: text,
        },
      });
      await prisma.conversation.update({
        where: { id: conversation!.id },
        data: { updatedAt: new Date() },
      });
    },
  });

  return result.toUIMessageStreamResponse({
    headers: { "x-conversation-id": conversation.id },
  });
}

import Link from "next/link";
import { auth, currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

export default async function DashboardPage() {
  const { userId } = await auth();
  const user = await currentUser();

  const conversations = userId
    ? await prisma.conversation.findMany({
        where: { clerkUserId: userId },
        orderBy: { updatedAt: "desc" },
        include: {
          messages: {
            orderBy: { createdAt: "asc" },
            take: 1,
          },
          _count: { select: { messages: true } },
        },
      })
    : [];

  const firstName = user?.firstName ?? "there";

  return (
    <main className="mx-auto w-full max-w-4xl px-5 py-16">
      <div className="flex items-center gap-4">
        {user?.imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={user.imageUrl}
            alt=""
            className="h-14 w-14 rounded-full border border-aqua-200"
          />
        )}
        <div>
          <h1 className="text-3xl font-bold text-aqua-900">
            Welcome back, {firstName} 👋
          </h1>
          <p className="text-aqua-700/80">
            Your water-conservation learning journey.
          </p>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-aqua-800">
          Your conversations
        </h2>
        <Link
          href="/chat"
          className="rounded-full bg-aqua-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-aqua-600"
        >
          + New chat
        </Link>
      </div>

      {conversations.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-aqua-200 bg-white p-10 text-center">
          <div className="text-4xl">💬</div>
          <p className="mt-3 text-aqua-700/80">
            You haven&apos;t chatted with AquaBot yet.
          </p>
          <Link
            href="/chat"
            className="mt-4 inline-block rounded-full bg-aqua-500 px-6 py-3 font-semibold text-white hover:bg-aqua-600"
          >
            Start your first conversation
          </Link>
        </div>
      ) : (
        <ul className="mt-6 space-y-3">
          {conversations.map((c) => (
            <li key={c.id}>
              <Link
                href={`/chat?c=${c.id}`}
                className="block rounded-xl border border-aqua-100 bg-white p-5 shadow-sm transition hover:border-aqua-300 hover:shadow-md"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-medium text-aqua-900">{c.title}</span>
                  <span className="shrink-0 text-xs text-aqua-500">
                    {new Date(c.updatedAt).toLocaleDateString()}
                  </span>
                </div>
                {c.messages[0] && (
                  <p className="mt-1 line-clamp-1 text-sm text-aqua-700/70">
                    {c.messages[0].content}
                  </p>
                )}
                <span className="mt-2 inline-block text-xs text-aqua-400">
                  {c._count.messages} message
                  {c._count.messages === 1 ? "" : "s"}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

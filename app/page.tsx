import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { SignInButton } from "@clerk/nextjs";

const benefits = [
  {
    icon: "🌧️",
    title: "Harvest the rain",
    text: "Collect rainwater that would otherwise run off — free water for gardens, cleaning, and more.",
  },
  {
    icon: "♻️",
    title: "Recycle & reuse",
    text: "Treat and reuse greywater to cut waste and reduce demand on freshwater sources.",
  },
  {
    icon: "🌍",
    title: "Protect communities",
    text: "Build local resilience against water scarcity — especially where every drop counts.",
  },
];

export default async function Home() {
  const { userId } = await auth();
  return (
    <main className="flex flex-1 flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-aqua-50 to-background">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-8 px-5 py-24 text-center">
          <span className="rounded-full bg-aqua-100 px-4 py-1.5 text-sm font-medium text-aqua-700">
            Rainwater Harvesting & Recycling Awareness
          </span>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-aqua-900 sm:text-6xl">
            Every drop counts. Learn to{" "}
            <span className="text-aqua-500">harvest</span> and{" "}
            <span className="text-aqua-500">recycle</span> water.
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-aqua-700/90">
            AquaCycle helps people, students, and communities understand
            sustainable water management — and gives you{" "}
            <strong>AquaBot</strong>, a friendly AI guide you can ask anything
            about water conservation, 24/7.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            {userId ? (
              <Link
                href="/chat"
                className="rounded-full bg-aqua-500 px-7 py-3.5 text-base font-semibold text-white shadow-md hover:bg-aqua-600"
              >
                💬 Chat with AquaBot
              </Link>
            ) : (
              <SignInButton mode="modal">
                <button className="rounded-full bg-aqua-500 px-7 py-3.5 text-base font-semibold text-white shadow-md hover:bg-aqua-600">
                  Get started — it&apos;s free
                </button>
              </SignInButton>
            )}
            <Link
              href="/learn"
              className="rounded-full border border-aqua-200 bg-white px-7 py-3.5 text-base font-semibold text-aqua-700 hover:bg-aqua-50"
            >
              Explore guides
            </Link>
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="mx-auto w-full max-w-6xl px-5 py-20">
        <h2 className="text-center text-3xl font-bold text-aqua-900">
          Why AquaCycle?
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-aqua-700/80">
          Water scarcity is a growing global challenge. Awareness is the first
          step toward change.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="rounded-2xl border border-aqua-100 bg-white p-7 shadow-sm transition hover:shadow-md"
            >
              <div className="text-4xl">{b.icon}</div>
              <h3 className="mt-4 text-xl font-semibold text-aqua-800">
                {b.title}
              </h3>
              <p className="mt-2 text-aqua-700/80">{b.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-aqua-900">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-5 py-16 text-center">
          <h2 className="max-w-2xl text-3xl font-bold text-white">
            Got a question about water? Just ask AquaBot.
          </h2>
          <p className="max-w-xl text-aqua-100/80">
            Sign in with Google to start a conversation and save your learning
            journey.
          </p>
          {userId ? (
            <Link
              href="/chat"
              className="rounded-full bg-white px-7 py-3.5 text-base font-semibold text-aqua-800 hover:bg-aqua-50"
            >
              Open the chat
            </Link>
          ) : (
            <SignInButton mode="modal">
              <button className="rounded-full bg-white px-7 py-3.5 text-base font-semibold text-aqua-800 hover:bg-aqua-50">
                Sign in to start
              </button>
            </SignInButton>
          )}
        </div>
      </section>

      <footer className="border-t border-aqua-100 bg-white py-8 text-center text-sm text-aqua-700/70">
        💧 AquaCycle — TechKidz Africa · {new Date().getFullYear()}
      </footer>
    </main>
  );
}

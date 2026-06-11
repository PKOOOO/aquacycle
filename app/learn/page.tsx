import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { SignInButton } from "@clerk/nextjs";

const guides = [
  {
    icon: "🛢️",
    title: "Set up a rain barrel",
    tips: [
      "Place a barrel under a downpipe from your roof gutter.",
      "Add a mesh screen on top to keep out leaves and mosquitoes.",
      "Fit a tap near the bottom to draw water easily.",
      "Use a first-flush diverter to discard the dirtiest initial runoff.",
    ],
  },
  {
    icon: "🌱",
    title: "Reuse greywater in the garden",
    tips: [
      "Collect water from showers, baths, and hand basins.",
      "Use plant-friendly, biodegradable soaps.",
      "Apply greywater directly to soil — not on edible leaves.",
      "Don't store greywater for more than 24 hours.",
    ],
  },
  {
    icon: "💧",
    title: "Save water every day",
    tips: [
      "Fix leaks quickly — a dripping tap wastes litres daily.",
      "Take shorter showers and turn off taps while brushing.",
      "Water plants early morning or evening to reduce evaporation.",
      "Only run washing machines with full loads.",
    ],
  },
  {
    icon: "🧪",
    title: "Make harvested water safer",
    tips: [
      "Filter through cloth or sand to remove debris.",
      "Boil water intended for drinking, or use proper treatment.",
      "Keep storage tanks covered and clean.",
      "Use harvested water for non-drinking needs when unsure.",
    ],
  },
];

export default async function LearnPage() {
  const { userId } = await auth();
  return (
    <main className="mx-auto w-full max-w-5xl px-5 py-16">
      <h1 className="text-4xl font-bold text-aqua-900">Guides & Tips</h1>
      <p className="mt-3 max-w-2xl text-lg text-aqua-700/90">
        Practical steps you can take to start harvesting and recycling water
        today. Want more detail on any of these? Ask AquaBot.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {guides.map((g) => (
          <article
            key={g.title}
            className="rounded-2xl border border-aqua-100 bg-white p-6 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <span className="text-3xl">{g.icon}</span>
              <h2 className="text-xl font-semibold text-aqua-800">{g.title}</h2>
            </div>
            <ul className="mt-4 space-y-2">
              {g.tips.map((t) => (
                <li key={t} className="flex gap-2 text-aqua-700/85">
                  <span className="text-aqua-400">•</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="mt-12 rounded-2xl bg-aqua-900 p-8 text-center">
        <h2 className="text-2xl font-bold text-white">
          Have a specific question?
        </h2>
        <p className="mt-2 text-aqua-100/80">
          AquaBot can give you personalised, step-by-step answers.
        </p>
        <div className="mt-5">
          {userId ? (
            <Link
              href="/chat"
              className="rounded-full bg-white px-6 py-3 font-semibold text-aqua-800 hover:bg-aqua-50"
            >
              Ask AquaBot
            </Link>
          ) : (
            <SignInButton mode="modal">
              <button className="rounded-full bg-white px-6 py-3 font-semibold text-aqua-800 hover:bg-aqua-50">
                Sign in to ask AquaBot
              </button>
            </SignInButton>
          )}
        </div>
      </div>
    </main>
  );
}

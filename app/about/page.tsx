const sections = [
  {
    heading: "What is rainwater harvesting?",
    body: "Rainwater harvesting is the practice of collecting and storing rainwater — usually from rooftops — instead of letting it run off and go to waste. The stored water can be used for gardens, washing, flushing toilets, and, with proper treatment, even drinking.",
  },
  {
    heading: "Why does it matter?",
    body: "Freshwater is limited and demand keeps growing. In many regions, especially across Africa, communities face real water scarcity. Harvesting rain reduces pressure on rivers, wells, and municipal supplies, and gives households a reliable backup source.",
  },
  {
    heading: "How does water recycling work?",
    body: "Water recycling means treating water that has already been used (like greywater from sinks and showers) so it can be safely reused. Simple systems can redirect greywater to gardens; more advanced systems filter and disinfect it for broader use — cutting waste dramatically.",
  },
  {
    heading: "The benefits",
    body: "Lower water bills, less strain on the environment, greater resilience during droughts, and healthier communities. Every litre harvested or recycled is a litre that doesn't have to come from a stressed freshwater source.",
  },
];

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-16">
      <h1 className="text-4xl font-bold text-aqua-900">About AquaCycle</h1>
      <p className="mt-4 text-lg text-aqua-700/90">
        AquaCycle is an awareness platform about rainwater harvesting and water
        recycling — explaining why collecting rainwater matters, how recycling
        reduces waste, and what communities can do to make a difference.
      </p>

      <div className="mt-10 space-y-8">
        {sections.map((s) => (
          <section key={s.heading}>
            <h2 className="text-2xl font-semibold text-aqua-800">
              {s.heading}
            </h2>
            <p className="mt-2 leading-7 text-aqua-700/85">{s.body}</p>
          </section>
        ))}
      </div>
    </main>
  );
}

export default function AIInsights() {
  const strengths = [
    "High demand in the AI market",
    "Scalable SaaS business model",
    "Strong customer pain point",
  ];

  const weaknesses = [
    "Highly competitive industry",
    "Requires initial marketing budget",
  ];

  const recommendations = [
    "Launch an MVP within 30 days.",
    "Target a niche audience first.",
    "Introduce a freemium pricing model.",
  ];

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
      <h2 className="text-2xl font-bold">
        AI Insights
      </h2>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">

        <div>
          <h3 className="mb-4 text-lg font-semibold text-green-400">
            Strengths
          </h3>

          <ul className="space-y-3">
            {strengths.map((item) => (
              <li
                key={item}
                className="rounded-xl bg-green-500/10 p-3 text-zinc-300"
              >
                ✅ {item}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-semibold text-red-400">
            Weaknesses
          </h3>

          <ul className="space-y-3">
            {weaknesses.map((item) => (
              <li
                key={item}
                className="rounded-xl bg-red-500/10 p-3 text-zinc-300"
              >
                ⚠️ {item}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-semibold text-violet-400">
            Recommendations
          </h3>

          <ul className="space-y-3">
            {recommendations.map((item) => (
              <li
                key={item}
                className="rounded-xl bg-violet-500/10 p-3 text-zinc-300"
              >
                💡 {item}
              </li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
}
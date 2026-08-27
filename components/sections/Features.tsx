import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import FadeIn from "@/components/ui/FadeIn";
import SectionHeading from "@/components/ui/SectionHeading";

const features = [
  {
    title: "AI Startup Validation",
    description:
      "Instantly validate your startup idea with AI-powered insights before investing time and money.",
  },
  {
    title: "Competitor Analysis",
    description:
      "Discover existing competitors, their strengths, weaknesses, and market positioning.",
  },
  {
    title: "Market Opportunity",
    description:
      "Analyze demand, audience size, trends, and growth potential in seconds.",
  },
  {
    title: "Risk Assessment",
    description:
      "Identify risks, challenges, and possible failure points before launching.",
  },
  {
    title: "AI Recommendations",
    description:
      "Receive practical suggestions to improve your idea and increase its chances of success.",
  },
  {
    title: "Investor-Ready Reports",
    description:
      "Generate beautiful reports you can share with your team or investors.",
  },
];

export default function Features() {
  return (
    <section className="py-32 bg-[#09090B]">
      <Container>

        <SectionHeading
          title="Everything You Need"
          highlight="To Launch Smarter"
          description="LaunchLens combines AI, market intelligence, and startup validation into one beautiful dashboard."
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {features.map((feature, index) => (
            <FadeIn key={feature.title} delay={index * 0.1}>
              <Card>
                <div className="mb-5 h-12 w-12 rounded-xl bg-violet-500/20 flex items-center justify-center text-2xl">
                  ✨
                </div>

                <h3 className="text-xl font-semibold text-white">
                  {feature.title}
                </h3>

                <p className="mt-4 text-zinc-400 leading-7">
                  {feature.description}
                </p>
              </Card>
            </FadeIn>
          ))}

        </div>

      </Container>
    </section>
  );
}
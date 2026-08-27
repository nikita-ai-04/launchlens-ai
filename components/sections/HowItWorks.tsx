import Container from "@/components/ui/Container";
import FadeIn from "@/components/ui/FadeIn";
import SectionHeading from "@/components/ui/SectionHeading";

const steps = [
  {
    number: "01",
    title: "Describe Your Startup",
    description:
      "Enter your startup idea in a few sentences. AI understands your business model instantly.",
  },
  {
    number: "02",
    title: "AI Performs Research",
    description:
      "LaunchLens searches competitors, market trends, customer demand, and validates your concept.",
  },
  {
    number: "03",
    title: "Receive Actionable Insights",
    description:
      "Get an AI-generated report with opportunity score, risks, competitor analysis, and suggestions.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-[#09090B] py-32">
      <Container>
        <SectionHeading
          title="How"
          highlight="LaunchLens Works"
          description="Validate your startup idea in minutes using AI-powered market research."
        />

        <div className="grid gap-8 lg:grid-cols-3">
          {steps.map((step, index) => (
            <FadeIn key={step.number} delay={index * 0.15}>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-300 hover:border-violet-400/40 hover:-translate-y-2">
                <div className="mb-6 text-5xl font-bold text-violet-400">
                  {step.number}
                </div>

                <h3 className="text-2xl font-semibold text-white">
                  {step.title}
                </h3>

                <p className="mt-4 leading-7 text-zinc-400">
                  {step.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
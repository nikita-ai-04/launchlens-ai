import Container from "@/components/ui/Container";
import FadeIn from "@/components/ui/FadeIn";

const companies = [
  "OpenAI",
  "Google",
  "Microsoft",
  "Y Combinator",
  "Stripe",
  "Vercel",
];

export default function TrustedBy() {
  return (
    <section className="bg-[#09090B] py-16">
      <Container>
        <FadeIn>
          <p className="text-center text-sm uppercase tracking-[0.3em] text-zinc-500">
            Inspired by the world's best builders
          </p>

          <div className="mt-10 grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
            {companies.map((company) => (
              <div
                key={company}
                className="flex h-16 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-sm font-semibold text-zinc-400 transition hover:border-violet-400/30 hover:text-white"
              >
                {company}
              </div>
            ))}
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
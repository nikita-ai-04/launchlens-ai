"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Rocket } from "lucide-react";
import Container from "../ui/Container";
import GlassCard from "../ui/GlassCard";

export default function StartupForm() {
  const router = useRouter();

  const [startupName, setStartupName] = useState("");
  const [idea, setIdea] = useState("");
  const [industry, setIndustry] = useState("AI");
  const [targetAudience, setTargetAudience] = useState("Students");
  const [businessModel, setBusinessModel] = useState("SaaS");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!startupName.trim() || !idea.trim()) {
      setError("Please enter your startup name and describe your idea.");
      return;
    }

    setError("");

    const params = new URLSearchParams({
      startup: startupName.trim(),
      idea: idea.trim(),
      industry,
      audience: targetAudience,
      model: businessModel,
    });

    router.push(`/analyze?${params.toString()}`);
  };

  return (
    <section className="relative py-28">
      <Container>
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
              <Rocket size={16} />
              Validate Your Startup
            </div>

            <h2 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
              Test Your Idea Before You Build
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-lg text-zinc-400">
              Describe your startup idea and let LaunchLens analyze its
              potential using AI-powered market research and competitor
              intelligence.
            </p>
          </div>

          <GlassCard>
            <div className="space-y-6">
              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-300">
                  Startup Name
                </label>

                <input
                  type="text"
                  value={startupName}
                  onChange={(e) => {
                    setStartupName(e.target.value);
                    setError("");
                  }}
                  placeholder="Example: LaunchLens"
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition focus:border-violet-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-300">
                  Describe Your Startup
                </label>

                <textarea
                  rows={6}
                  value={idea}
                  onChange={(e) => {
                    setIdea(e.target.value);
                    setError("");
                  }}
                  placeholder="Explain what your startup does..."
                  className="w-full resize-none rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition focus:border-violet-500"
                />
              </div>

              <div className="grid gap-5 md:grid-cols-3">
                <div>
                  <label className="mb-2 block text-sm text-zinc-300">
                    Industry
                  </label>

                  <select
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-white outline-none"
                  >
                    <option className="bg-zinc-900">AI</option>
                    <option className="bg-zinc-900">Healthcare</option>
                    <option className="bg-zinc-900">FinTech</option>
                    <option className="bg-zinc-900">Education</option>
                    <option className="bg-zinc-900">E-commerce</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-zinc-300">
                    Target Audience
                  </label>

                  <select
                    value={targetAudience}
                    onChange={(e) => setTargetAudience(e.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-white outline-none"
                  >
                    <option className="bg-zinc-900">Students</option>
                    <option className="bg-zinc-900">Professionals</option>
                    <option className="bg-zinc-900">Businesses</option>
                    <option className="bg-zinc-900">Developers</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-zinc-300">
                    Business Model
                  </label>

                  <select
                    value={businessModel}
                    onChange={(e) => setBusinessModel(e.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-white outline-none"
                  >
                    <option className="bg-zinc-900">SaaS</option>
                    <option className="bg-zinc-900">Marketplace</option>
                    <option className="bg-zinc-900">Subscription</option>
                    <option className="bg-zinc-900">Freemium</option>
                  </select>
                </div>
              </div>

              {error && (
                <p className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                  {error}
                </p>
              )}

              <button
                type="button"
                onClick={handleSubmit}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-violet-600 px-6 py-4 text-lg font-semibold text-white transition hover:bg-violet-500"
              >
                Analyze My Startup
                <ArrowRight size={20} />
              </button>
            </div>
          </GlassCard>
        </div>
      </Container>
    </section>
  );
}
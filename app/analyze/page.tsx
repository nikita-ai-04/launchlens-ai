"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Brain,
  Search,
  BarChart3,
  CheckCircle2,
} from "lucide-react";

const steps = [
  {
    title: "Understanding your startup idea",
    icon: Brain,
  },
  {
    title: "Researching market demand",
    icon: Search,
  },
  {
    title: "Analyzing competitors",
    icon: BarChart3,
  },
  {
    title: "Generating startup report",
    icon: CheckCircle2,
  },
];

function AnalyzeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [currentStep, setCurrentStep] = useState(0);
  const [error, setError] = useState("");

  const startedRef = useRef(false);

  const startup = searchParams.get("startup") || "";
  const idea = searchParams.get("idea") || "";
  const industry = searchParams.get("industry") || "AI";
  const audience = searchParams.get("audience") || "Students";
  const model = searchParams.get("model") || "SaaS";

  useEffect(() => {
    if (startedRef.current) {
      return;
    }

    startedRef.current = true;

    const runAnalysis = async () => {
      try {
        if (!startup || !idea) {
          setError("Startup information is missing.");

          setTimeout(() => {
            router.push("/");
          }, 2000);

          return;
        }

        const response = await fetch("/api/analyze", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            startup,
            idea,
            industry,
            audience,
            model,
          }),
        });

        if (!response.ok) {
          throw new Error("Analysis request failed.");
        }

        const result = await response.json();

        for (let i = 0; i < steps.length; i++) {
          setCurrentStep(i);

          await new Promise((resolve) => {
            setTimeout(resolve, 1200);
          });
        }

        sessionStorage.setItem(
          "launchlens-analysis",
          JSON.stringify(result)
        );

        router.push(
          `/results?startup=${encodeURIComponent(startup)}`
        );
      } catch (err) {
        console.error("Analysis error:", err);

        setError(
          "Something went wrong while analyzing your startup."
        );
      }
    };

    runAnalysis();
  }, [
    router,
    startup,
    idea,
    industry,
    audience,
    model,
  ]);

  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#09090b] px-6 text-white">
      <div className="w-full max-w-xl rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-xl">

        <div className="mb-8">
          <p className="text-sm font-medium text-violet-400">
            LaunchLens AI
          </p>

          <h1 className="mt-2 text-4xl font-bold">
            Analyzing {startup || "Your Startup"}
          </h1>

          <p className="mt-3 line-clamp-2 text-zinc-400">
            {idea || "Preparing your startup analysis..."}
          </p>
        </div>

        <div className="mb-8 grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <p className="text-xs text-zinc-500">
              Industry
            </p>

            <p className="mt-1 text-sm font-medium">
              {industry}
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <p className="text-xs text-zinc-500">
              Audience
            </p>

            <p className="mt-1 text-sm font-medium">
              {audience}
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <p className="text-xs text-zinc-500">
              Model
            </p>

            <p className="mt-1 text-sm font-medium">
              {model}
            </p>
          </div>
        </div>

        {error ? (
          <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-5 text-center">
            <p className="text-red-400">
              {error}
            </p>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {steps.map((step, index) => {
                const Icon = step.icon;

                const completed = index < currentStep;
                const active = index === currentStep;

                return (
                  <div
                    key={step.title}
                    className={`flex items-center gap-4 rounded-2xl border p-4 transition-all duration-500 ${
                      active || completed
                        ? "border-violet-500/30 bg-violet-500/10"
                        : "border-white/5 bg-white/5"
                    }`}
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        active || completed
                          ? "bg-violet-500/20"
                          : "bg-white/5"
                      }`}
                    >
                      <Icon
                        size={20}
                        className={
                          active || completed
                            ? "text-violet-400"
                            : "text-zinc-500"
                        }
                      />
                    </div>

                    <p className="flex-1 text-sm font-medium">
                      {step.title}
                    </p>

                    {completed && (
                      <CheckCircle2
                        size={20}
                        className="text-green-400"
                      />
                    )}

                    {active && !completed && (
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-violet-400/30 border-t-violet-400" />
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-10">
              <div className="mb-2 flex justify-between text-xs text-zinc-500">
                <span>Analysis progress</span>

                <span>
                  {Math.round(progress)}%
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-violet-500 transition-all duration-700"
                  style={{
                    width: `${progress}%`,
                  }}
                />
              </div>
            </div>

            <p className="mt-6 text-center text-xs text-zinc-500">
              LaunchLens is preparing your startup report.
            </p>
          </>
        )}
      </div>
    </main>
  );
}

export default function AnalyzePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#09090b] text-white">
          <div className="text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-violet-400/30 border-t-violet-400" />

            <p className="mt-5 text-zinc-400">
              Preparing analysis...
            </p>
          </div>
        </div>
      }
    >
      <AnalyzeContent />
    </Suspense>
  );
}
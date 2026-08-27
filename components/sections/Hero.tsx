"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Hero() {
  const router = useRouter();

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      <div className="mx-auto max-w-7xl text-center">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-5 py-2 text-sm text-violet-300 backdrop-blur-xl"
        >
          <Sparkles size={16} />
          AI Powered Startup Validation
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mt-8 text-6xl font-extrabold leading-tight md:text-8xl"
        >
          Validate Your
          <br />

          <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
            Startup Idea
          </span>

          <br />

          Before You Build
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mx-auto mt-8 max-w-3xl text-xl leading-8 text-zinc-400"
        >
          LaunchLens uses Artificial Intelligence to analyze your startup,
          evaluate the market, inspect competitors, identify strengths and
          weaknesses, and generate an investor-ready report in seconds.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-6"
        >
          <button
            onClick={() => router.push("/analyze")}
            className="rounded-2xl bg-violet-600 px-8 py-4 text-lg font-semibold transition-all duration-300 hover:scale-105 hover:bg-violet-500"
          >
            Analyze My Startup
          </button>

          <button className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-8 py-4 text-lg backdrop-blur-xl transition-all duration-300 hover:bg-white/10">
            Watch Demo
            <ArrowRight size={20} />
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-16 flex flex-wrap justify-center gap-10 text-zinc-400"
        >
          <div>
            <p className="text-4xl font-bold text-white">10K+</p>
            <p>Ideas Analyzed</p>
          </div>

          <div>
            <p className="text-4xl font-bold text-white">94%</p>
            <p>Prediction Accuracy</p>
          </div>

          <div>
            <p className="text-4xl font-bold text-white">50+</p>
            <p>Market Categories</p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
"use client";

export default function Footer() {
  return (
    <footer className="mt-28 border-t border-white/10 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-6 md:flex-row">

        <div>
          <h2 className="text-2xl font-bold text-white">
            LaunchLens
          </h2>

          <p className="mt-2 max-w-sm text-zinc-400">
            AI-powered startup validation platform helping founders
            evaluate ideas before building.
          </p>
        </div>

        <div className="flex items-center gap-8 text-sm text-zinc-400">

          <a
            href="#"
            className="transition duration-300 hover:text-violet-400"
          >
            GitHub
          </a>

          <a
            href="#"
            className="transition duration-300 hover:text-violet-400"
          >
            LinkedIn
          </a>

          <a
            href="#"
            className="transition duration-300 hover:text-violet-400"
          >
            X (Twitter)
          </a>

        </div>
      </div>

      <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-zinc-500">
        © 2026 LaunchLens. Built with ❤️ using Next.js & Gemini AI.
      </div>
    </footer>
  );
}
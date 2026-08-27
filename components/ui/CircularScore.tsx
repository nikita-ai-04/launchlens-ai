"use client";

import { useEffect, useState } from "react";

type CircularScoreProps = {
  score: number;
};

export default function CircularScore({
  score,
}: CircularScoreProps) {
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    let current = 0;

    const timer = setInterval(() => {
      current++;

      setDisplayScore(current);

      if (current >= score) {
        clearInterval(timer);
      }
    }, 20);

    return () => clearInterval(timer);
  }, [score]);

  const radius = 90;
  const stroke = 10;
  const circumference = 2 * Math.PI * radius;

  const offset =
    circumference - (displayScore / 100) * circumference;

  return (
    <div className="flex flex-col items-center">

      <div className="relative">

        <svg
          width="220"
          height="220"
          className="-rotate-90"
        >
          <circle
            cx="110"
            cy="110"
            r={radius}
            stroke="#27272a"
            strokeWidth={stroke}
            fill="none"
          />

          <circle
            cx="110"
            cy="110"
            r={radius}
            stroke="#8b5cf6"
            strokeWidth={stroke}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{
              transition: "stroke-dashoffset .5s",
            }}
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">

          <span className="text-6xl font-bold">
            {displayScore}
          </span>

          <span className="text-zinc-400">
            /100
          </span>

        </div>

      </div>

      <h3 className="mt-6 text-xl font-semibold">
        AI Startup Score
      </h3>

    </div>
  );
}
import { ReactNode } from "react";

type ScoreCardProps = {
  title: string;
  value: string;
  subtitle: string;
  icon?: ReactNode;
};

export default function ScoreCard({
  title,
  value,
  subtitle,
  icon,
}: ScoreCardProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/30">
      {icon && (
        <div className="mb-4 text-violet-400">
          {icon}
        </div>
      )}

      <p className="text-sm text-zinc-400">
        {title}
      </p>

      <h2 className="mt-3 text-4xl font-bold text-white">
        {value}
      </h2>

      <p className="mt-2 text-zinc-400">
        {subtitle}
      </p>
    </div>
  );
}
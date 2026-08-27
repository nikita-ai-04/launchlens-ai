type ProgressBarProps = {
  title: string;
  value: number;
};

export default function ProgressBar({
  title,
  value,
}: ProgressBarProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-zinc-300">{title}</span>
        <span className="font-semibold text-violet-400">
          {value}%
        </span>
      </div>

      <div className="h-3 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all duration-700"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
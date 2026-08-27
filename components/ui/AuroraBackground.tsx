export default function AuroraBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden -z-10">
      <div className="absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-violet-500/20 blur-[140px]" />

      <div className="absolute right-0 top-20 h-[500px] w-[500px] rounded-full bg-fuchsia-500/20 blur-[160px]" />

      <div className="absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full bg-purple-400/10 blur-[140px]" />
    </div>
  );
}
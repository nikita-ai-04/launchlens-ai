type GlassCardProps = {
  children: React.ReactNode;
};

export default function GlassCard({
  children,
}: GlassCardProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl shadow-xl shadow-violet-500/10 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/30">
      {children}
    </div>
  );
}
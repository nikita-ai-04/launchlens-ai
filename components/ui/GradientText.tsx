type GradientTextProps = {
  children: React.ReactNode;
};

export default function GradientText({
  children,
}: GradientTextProps) {
  return (
    <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-violet-500 bg-clip-text text-transparent">
      {children}
    </span>
  );
}
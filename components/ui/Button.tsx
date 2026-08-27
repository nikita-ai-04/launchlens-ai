type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
};

export default function Button({
  children,
  variant = "primary",
}: ButtonProps) {
  const styles = {
    primary:
      "bg-violet-500 hover:bg-violet-400 text-white shadow-lg shadow-violet-500/20",
    secondary:
      "border border-violet-400/20 bg-white/5 hover:bg-white/10 text-violet-100 backdrop-blur-md",
  };

  return (
    <button
      className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 ${styles[variant]}`}
    >
      {children}
    </button>
  );
}
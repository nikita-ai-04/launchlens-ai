import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/20 backdrop-blur-xl">
      <Container>
        <nav className="flex h-20 items-center justify-between">
          <div className="text-2xl font-bold tracking-tight text-white">
            Launch<span className="text-violet-400">Lens</span>
          </div>

          <div className="hidden items-center gap-8 text-sm text-zinc-300 md:flex">
            <a href="#" className="transition hover:text-violet-300">
              Features
            </a>

            <a href="#" className="transition hover:text-violet-300">
              Pricing
            </a>

            <a href="#" className="transition hover:text-violet-300">
              About
            </a>
          </div>

          <Button>Get Started</Button>
        </nav>
      </Container>
    </header>
  );
}
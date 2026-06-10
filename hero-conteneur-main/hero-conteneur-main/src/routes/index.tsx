import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pierre Constant  Ake — Développeur Web" },
      { name: "description", content: "Développeur web front-end passionnée par la conception et le développement de sites web et d’applications modernes." },
      { property: "og:title", content: "Pierre Constant  Ake — Développeur Web" },
      { property: "og:description", content: "Développeur web front-end passionnée par la conception et le développement de sites web et d’applications modernes." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-6">
      {/* Subtle decorative background blobs */}
      <div
        className="pointer-events-none absolute top-1/4 left-1/4 h-72 w-72 rounded-full blur-3xl"
        style={{ backgroundColor: "oklch(0.22 0.12 255 / 0.04)" }}
      />
      <div
        className="pointer-events-none absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full blur-3xl"
        style={{ backgroundColor: "oklch(0.22 0.12 255 / 0.05)" }}
      />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl md:text-7xl lg:text-8xl">
          Pierre Constant  Ake
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl md:text-2xl">
          Développeur web front-end passionnée par la conception et le développement de sites web et d’applications modernes.
        </p>
        <div className="mt-10 flex justify-center">
          <Link to="/projets">
            <Button
              size="lg"
              className="group rounded-full px-8 py-6 text-lg font-semibold shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              Voir mes projets
              <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

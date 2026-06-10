import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/projets")({
  head: () => ({
    meta: [
      { title: "Mes projets — Pierre Constant Sagne Ake" },
      { name: "description", content: "Découvrez les projets de Pierre Constant Sagne Ake, développeur web." },
    ],
  }),
  component: ProjetsPage,
});

function ProjetsPage() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center">
      <h1 className="text-3xl font-bold text-foreground sm:text-5xl">Mes projets</h1>
      <p className="mt-4 max-w-xl text-muted-foreground">
        Cette section sera bientôt enrichie avec mes réalisations. Revenez me voir prochainement !
      </p>
      <div className="mt-8">
        <Link to="/">
          <Button variant="outline" size="lg" className="rounded-full">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour à l&apos;accueil
          </Button>
        </Link>
      </div>
    </section>
  );
}

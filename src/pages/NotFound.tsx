import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Seo } from "@/components/shared/Seo";
import { Container } from "@/components/ui/Container";
import { buttonVariants } from "@/components/ui/Button";

export function NotFound() {
  return (
    <>
      <Seo
        title="Page not found"
        description="The page you're looking for doesn't exist."
      />
      <section className="flex min-h-[70vh] items-center py-24">
        <Container className="flex flex-col items-center gap-6 text-center">
          <span className="font-display text-7xl font-bold text-primary/30">
            404
          </span>
          <h1 className="font-display text-2xl font-semibold sm:text-3xl">
            This page went off the grid.
          </h1>
          <p className="max-w-sm text-muted">
            The page you're looking for may have moved or no longer exists.
            Let's get you back on track.
          </p>
          <Link to="/" className={buttonVariants({ size: "lg" })}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to home
          </Link>
        </Container>
      </section>
    </>
  );
}

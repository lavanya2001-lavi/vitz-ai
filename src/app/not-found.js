import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-background min-h-[70vh] flex flex-col items-center justify-center py-32 px-6">
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] max-w-[100vw] max-h-[100vw] rounded-full bg-accent-primary/5 blur-[120px]" />
      <div className="relative z-10 text-center flex flex-col items-center gap-6 max-w-md">
        <span className="font-mono text-xs font-bold tracking-[0.3em] text-accent-primary uppercase">
          Error 404
        </span>
        <h1 className="font-heading text-5xl sm:text-6xl font-bold tracking-[-0.04em] text-text-primary">
          System Out of Bounds
        </h1>
        <p className="font-sans text-base text-text-secondary leading-7">
          The requested coordinate cluster does not exist or has been archived. Verify the path or return to navigation base.
        </p>
        <Button href="/" variant="primary" size="md" className="mt-4">
          Return to Base
        </Button>
      </div>
    </section>
  );
}

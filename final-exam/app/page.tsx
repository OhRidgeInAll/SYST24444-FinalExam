export default function Page() {
  return (
    <section className="flex max-w-2xl flex-col gap-4">
      <p className="text-sm font-medium tracking-wide text-muted-foreground uppercase">
        SYST24444 Final Exam
      </p>
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        Start here
      </h1>
      <p className="text-base leading-7 text-muted-foreground">
        Your home page content goes here. The header, main area, and footer are
        shared across every page and live in{" "}
        <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm text-foreground">
          app/layout.tsx
        </code>
        . This content lives in{" "}
        <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm text-foreground">
          app/page.tsx
        </code>
        .
      </p>
    </section>
  )
}

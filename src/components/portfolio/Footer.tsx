export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 font-mono text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>Designed and built with curiosity, code and continuous learning.</p>
        <p><span className="text-primary">$</span> exit<span className="cursor-blink ml-1 inline-block h-4 w-2 translate-y-0.5 bg-primary" aria-hidden /></p>
      </div>
    </footer>
  );
}

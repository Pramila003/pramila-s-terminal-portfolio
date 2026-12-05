import type { ReactNode } from "react";
import { motion } from "framer-motion";

export function TerminalWindow({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-primary/40 ${className}`}>
      <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
        <span className="h-3 w-3 rounded-full bg-dot-red" aria-hidden />
        <span className="h-3 w-3 rounded-full bg-dot-yellow" aria-hidden />
        <span className="h-3 w-3 rounded-full bg-primary" aria-hidden />
        <span className="ml-2 truncate font-mono text-xs text-muted-foreground">{title}</span>
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </div>
  );
}

export function Section({ id, command, title, children }: { id: string; command: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 py-16 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.4 }}
      >
        <p className="font-mono text-sm text-primary">$ {command}</p>
        <h2 className="mt-2 mb-8 font-mono text-2xl font-bold text-foreground sm:text-3xl">{title}</h2>
        {children}
      </motion.div>
    </section>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="rounded border border-border bg-secondary px-2 py-0.5 font-mono text-xs text-muted-foreground">{children}</span>;
}

/** A link button; when href is empty it renders a disabled pill so no button is nonfunctional. */
export function LinkButton({ href, children, variant = "outline", download }: { href: string; children: ReactNode; variant?: "primary" | "outline"; download?: boolean }) {
  const base = "inline-flex items-center gap-2 rounded-md px-4 py-2 font-mono text-sm transition-colors";
  const styles = variant === "primary" ? "bg-primary text-primary-foreground hover:bg-primary/85" : "border border-border text-foreground hover:border-primary hover:text-primary";
  if (!href) {
    return (
      <span aria-disabled="true" title="Link coming soon" className={`${base} cursor-not-allowed border border-dashed border-border text-muted-foreground opacity-70`}>
        {children}
      </span>
    );
  }
  const external = href.startsWith("http");
  return (
    <a href={href} className={`${base} ${styles}`} {...(external ? { target: "_blank", rel: "noreferrer" } : {})} {...(download ? { download: true } : {})}>
      {children}
    </a>
  );
}

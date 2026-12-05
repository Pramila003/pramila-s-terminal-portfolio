import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function TerminalWindow({ title, children, className = "", variant = "terminal" }: { title: string; children: ReactNode; className?: string; variant?: "terminal" | "plain" }) {
  return (
    <div className={`overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-primary/40 ${className}`}>
      {variant === "terminal" && <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
        <span className="h-3 w-3 rounded-full bg-dot-red" aria-hidden />
        <span className="h-3 w-3 rounded-full bg-dot-yellow" aria-hidden />
        <span className="h-3 w-3 rounded-full bg-primary" aria-hidden />
        <span className="ml-2 truncate font-mono text-xs text-muted-foreground">{title}</span>
      </div>}
      <div className="p-5 sm:p-6">
        {variant === "plain" && title && <h3 className="mb-4 text-lg font-semibold text-foreground">{title}</h3>}
        {children}
      </div>
    </div>
  );
}

export function Section({ id, command, title, subtitle, cursor = false, children }: { id: string; command?: string; title: string; subtitle?: string; cursor?: boolean; children: ReactNode }) {
  const reduceMotion = useReducedMotion();
  return (
    <section id={id} className={`scroll-mt-20 ${command ? "py-16 sm:py-20" : "py-12 sm:py-16"}`}>
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: reduceMotion ? 0 : 0.4 }}
      >
        {command && <p className="font-mono text-sm text-primary">$ {command}</p>}
        <h2 className={`${command || cursor ? `${command ? "mt-2 " : ""}font-mono` : "border-l-2 border-primary pl-4"} ${subtitle ? "mb-2" : "mb-7"} text-2xl font-bold text-foreground sm:text-3xl`}>
          {title}
          {cursor && <span className="cursor-blink ml-2 inline-block h-6 w-2.5 translate-y-0.5 bg-primary" aria-hidden />}
        </h2>
        {subtitle && <p className="mb-7 text-sm leading-6 text-muted-foreground sm:text-base">{subtitle}</p>}
        {children}
      </motion.div>
    </section>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="rounded border border-border bg-secondary px-2 py-0.5 font-mono text-xs text-muted-foreground">{children}</span>;
}

/** A link button; when href is empty it renders a disabled pill so no button is nonfunctional. */
export function LinkButton({ href, children, variant = "outline", download, newTab = false }: { href: string; children: ReactNode; variant?: "primary" | "outline"; download?: boolean; newTab?: boolean }) {
  const base = "inline-flex items-center gap-2 rounded-md px-4 py-2 font-mono text-sm transition-colors";
  const styles = variant === "primary" ? "bg-primary text-primary-foreground hover:bg-primary/85" : "border border-border text-foreground hover:border-primary hover:text-primary";
  if (!href) {
    return (
      <Button disabled title="Link coming soon" variant="ghost" className={`${base} h-auto min-h-11 border border-dashed border-border text-muted-foreground disabled:opacity-70`}>
        {children}
      </Button>
    );
  }
  const external = href.startsWith("http");
  return (
    <Button asChild variant="ghost" className={`${base} ${styles} h-auto min-h-11`}>
    <a href={href} {...(!download && (external || newTab) ? { target: "_blank", rel: "noreferrer" } : {})} {...(download ? { download: true } : {})}>
      {children}
    </a>
    </Button>
  );
}

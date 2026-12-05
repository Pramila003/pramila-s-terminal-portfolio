import { useEffect, useState } from "react";

export function TypingRoles({ roles }: { roles: string[] }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => {
      setText("");
      setDeleting(false);
      setIndex(0);
    };
    media.addEventListener("change", updatePreference);
    return () => media.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const full = roles[index % roles.length] ?? "";
    if (reduce) {
      setText(roles[0] ?? "");
      return;
    }
    let delay = deleting ? 40 : 80;
    if (!deleting && text === full) delay = 1800;
    const t = setTimeout(() => {
      if (!deleting && text === full) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => i + 1);
      } else setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index, roles]);

  return (
    <span className="font-mono text-primary" aria-label={roles.join(", ")}>
      <span aria-hidden>{text}</span>
      <span aria-hidden className="cursor-blink ml-0.5 inline-block h-[1.1em] w-2 translate-y-[0.2em] bg-primary" />
    </span>
  );
}

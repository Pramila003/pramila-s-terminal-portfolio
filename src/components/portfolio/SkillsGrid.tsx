import { Children, useEffect, useRef, type ReactNode } from "react";

/** Content-sized grid rows keep short categories compact beside featured categories. */
export function SkillsGrid({ children }: { children: ReactNode }) {
  const gridRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    grid.style.gridAutoRows = "8px";
    const resize = () => {
      for (const cell of Array.from(grid.children)) {
        if (!(cell instanceof HTMLElement)) continue;
        const card = cell.firstElementChild;
        if (!card) continue;
        cell.style.gridRowEnd = `span ${Math.ceil((card.getBoundingClientRect().height + 20) / 28)}`;
      }
    };
    const observer = new ResizeObserver(resize);
    for (const cell of Array.from(grid.children)) {
      if (cell.firstElementChild) observer.observe(cell.firstElementChild);
    }
    resize();
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={gridRef} className="grid grid-cols-1 items-start gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {Children.toArray(children).map((child, index) => (
        <div key={index} className={`min-w-0 ${index === 1 || index === 4 ? "lg:col-span-2" : ""}`}>{child}</div>
      ))}
    </div>
  );
}
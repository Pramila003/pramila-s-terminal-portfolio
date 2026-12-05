import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { Footer } from "@/components/portfolio/Footer";
import { About, Contact, Experience, Hero, Projects, Skills, projectFilters } from "@/components/portfolio/Sections";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { category?: string } => {
    const c = search["category"];
    return typeof c === "string" && (projectFilters as readonly string[]).includes(c) ? { category: c } : {};
  },
  head: () => ({
    meta: [
      { title: "Pramila Yamgar — AI & Backend Developer" },
      { name: "description", content: "Portfolio of Pramila Yamgar, AI & Backend Developer building agentic AI systems with Python, FastAPI, LangChain and LangGraph." },
      { property: "og:title", content: "Pramila Yamgar — AI & Backend Developer" },
      { property: "og:description", content: "Agentic AI, Generative AI and Python backend projects by Pramila Yamgar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { category } = Route.useSearch();
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects filter={category ?? "All"} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

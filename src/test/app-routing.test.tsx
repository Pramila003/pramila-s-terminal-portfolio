import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("keeps the existing ITSM case-study route available", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes("/case-study/itsm-desk-agent");

    expect(matches.at(-1)?.routeId).toBe("/case-study/itsm-desk-agent");
  });

  it.each([
    ["/case-study/itsm-desk-agent", "/case-study/itsm-desk-agent"],
    ["/case-study/road-object-detection", "/case-study/road-object-detection"],
    ["/projects/linkpilot-ai", "/projects/linkpilot-ai"],
    ["/projects/travelmate-ai", "/projects/travelmate-ai"],
    ["/projects/smart-exam-evaluator", "/projects/smart-exam-evaluator"],
    ["/projects/handwritten-ocr", "/projects/handwritten-ocr"],
    ["/projects/rakshanet", "/projects/rakshanet"],
  ])("keeps the project route %s available", (path, routeId) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes(path).at(-1)?.routeId).toBe(routeId);
  });
});

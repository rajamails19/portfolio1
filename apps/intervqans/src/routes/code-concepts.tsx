import { createFileRoute } from "@tanstack/react-router";
import { CodeConceptsView } from "@/components/CodeConceptsView";
import { useRequireNoir } from "@/themes/ThemeContext";

export const Route = createFileRoute("/code-concepts")({
  head: () => ({
    meta: [
      { title: "Code-Concepts-Understand — StudyDeck" },
      { property: "og:title", content: "Code-Concepts-Understand — StudyDeck" },
    ],
  }),
  component: () => {
    const isNoir = useRequireNoir();
    if (!isNoir) return null;
    return <CodeConceptsView />;
  },
});

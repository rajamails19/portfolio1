import { createFileRoute } from "@tanstack/react-router";
import { FriendsTalkView } from "@/components/FriendsTalkView";
import { useRequireNoir } from "@/themes/ThemeContext";

export const Route = createFileRoute("/friends-talk")({
  head: () => ({
    meta: [
      { title: "Just Friends-Humans Talk — StudyDeck" },
      { property: "og:title", content: "Just Friends-Humans Talk — StudyDeck" },
    ],
  }),
  component: () => {
    const isNoir = useRequireNoir();
    if (!isNoir) return null;
    return <FriendsTalkView />;
  },
});

import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, Infinity as InfinityIcon } from "lucide-react";
import { Footer, ProjectTabPage, TabNavigation } from "../index";

export const Route = createFileRoute("/tab/$tabId")({
  component: TabRoutePage,
});

function TabRoutePage() {
  const { tabId } = useParams({ from: "/tab/$tabId" });

  return (
    <div className="min-h-[100dvh] bg-background text-foreground">
      <nav className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-3">
        <Link to="/" className="flex items-center gap-2.5">
          <InfinityIcon className="h-7 w-7 text-foreground" strokeWidth={2.5} />
          <span className="text-xl font-semibold tracking-normal text-foreground/90">
            Portfolio Raja
          </span>
        </Link>
        <div className="flex items-center gap-5 text-sm text-muted-foreground">
          <TabNavigation light />
          <Link
            to="/"
            className="flex items-center gap-1.5 font-medium transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> Home
          </Link>
        </div>
      </nav>
      <ProjectTabPage tabId={tabId} />
      <Footer />
    </div>
  );
}

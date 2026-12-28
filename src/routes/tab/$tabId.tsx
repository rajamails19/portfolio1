import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, Infinity as InfinityIcon, Menu, X } from "lucide-react";
import { useState } from "react";
import { Footer, ProjectTabPage, TabNavigation } from "../index";

export const Route = createFileRoute("/tab/$tabId")({
  component: TabRoutePage,
});

function TabRoutePage() {
  const { tabId } = useParams({ from: "/tab/$tabId" });
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="min-h-[100dvh] bg-background text-foreground">
      <nav className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-3">
        <Link to="/" className="flex items-center gap-2.5">
          <InfinityIcon className="h-7 w-7 text-foreground" strokeWidth={2.5} />
          <span className="text-xl font-semibold tracking-normal text-foreground/90">
            Portfolio Raja
          </span>
        </Link>
        <div className="hidden items-center gap-5 text-sm text-muted-foreground lg:flex">
          <TabNavigation light />
          <Link
            to="/"
            className="flex items-center gap-1.5 font-medium transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> Home
          </Link>
        </div>
        <div className="flex items-center gap-3 lg:hidden">
          <Link
            to="/"
            className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> Home
          </Link>
          <button
            type="button"
            onClick={() => setMobileNavOpen((value) => !value)}
            aria-label={mobileNavOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileNavOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-foreground"
          >
            {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      {mobileNavOpen && (
        <div className="mx-5 mb-2 rounded-2xl border border-black/10 bg-white p-2 shadow-sm lg:hidden">
          <TabNavigation mobile light />
        </div>
      )}
      <ProjectTabPage tabId={tabId} />
      <Footer />
    </div>
  );
}

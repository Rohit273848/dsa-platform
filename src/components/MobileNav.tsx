import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bookmark,
  BookOpen,
  Brain,
  Code2,
  Command,
  Database,
  FileCode2,
  LayoutGrid,
  ListChecks,
  MessageSquareCode,
  Moon,
  Search,
  Sun,
  User,
  X,
} from "lucide-react";
import type { PageId } from "../utils";

type MobileNavProps = {
  page: PageId;
  onNavigate: (page: PageId) => void;
  query: string;
  onQueryChange: (value: string) => void;
  dark: boolean;
  onToggleTheme: () => void;
  savedCount: number;
  isSignedIn?: boolean;
  onOpenAuth?: () => void;
};

const TABS: Array<{ id: PageId; label: string; icon: typeof LayoutGrid }> = [
  { id: "Overview", label: "Overview", icon: LayoutGrid },
  { id: "All questions", label: "Library", icon: ListChecks },
  { id: "Topics", label: "Topics", icon: BookOpen },
  { id: "Patterns", label: "Patterns", icon: Command },
  { id: "Aptitude", label: "Aptitude", icon: Brain },
  { id: "SQL", label: "SQL", icon: Database },
  { id: "TCS NQT", label: "NQT", icon: FileCode2 },
  { id: "Interviews", label: "Interview", icon: MessageSquareCode },
  { id: "Bookmarks", label: "Saved", icon: Bookmark },
];

export function MobileTopBar({
  page,
  onNavigate,
  query,
  onQueryChange,
  dark,
  onToggleTheme,
  isSignedIn,
  onOpenAuth,
}: Omit<MobileNavProps, "savedCount">) {
  const [searchOpen, setSearchOpen] = useState(false);

  const isLibraryView =
    page === "All questions" || page === "Bookmarks" || page === "Revision";

  return (
    <header className="mobile-topbar">
      <div className="mobile-topbar-row">
        <button
          type="button"
          className="mobile-brand"
          onClick={() => onNavigate("Overview")}
        >
          <span className="brand-mark" aria-hidden="true">
            <Code2 size={13} strokeWidth={2.3} />
          </span>
          <span>Last Sheet</span>
        </button>

        <div className="mobile-top-actions">
          {!isLibraryView && (
            <button
              type="button"
              className="icon-action"
              aria-label={searchOpen ? "Close search" : "Search questions"}
              onClick={() => setSearchOpen((prev) => !prev)}
            >
              {searchOpen ? <X size={18} /> : <Search size={18} />}
            </button>
          )}
          <button
            type="button"
            className="icon-action"
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            onClick={onToggleTheme}
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          {onOpenAuth && (
            <button
              type="button"
              className={`icon-action${isSignedIn ? " is-signed-in" : ""}`}
              aria-label={isSignedIn ? "Open account" : "Sign in"}
              onClick={onOpenAuth}
            >
              <User size={18} />
            </button>
          )}
        </div>
      </div>

      <AnimatePresence initial={false}>
        {searchOpen && !isLibraryView && (
          <motion.div
            className="mobile-search-bar"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: "hidden" }}
          >
            <div className="search-pill">
              <Search size={15} />
              <input
                autoFocus
                placeholder="Search 506 questions..."
                value={query}
                onChange={(e) => {
                  onQueryChange(e.target.value);
                  if (e.target.value.trim()) {
                    onNavigate("All questions");
                    setSearchOpen(false);
                  }
                }}
              />
              {query && (
                <button
                  type="button"
                  className="search-clear"
                  aria-label="Clear search"
                  onClick={() => onQueryChange("")}
                >
                  <X size={11} strokeWidth={2.5} />
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export function MobileTabBar({
  page,
  onNavigate,
  savedCount,
}: Pick<MobileNavProps, "page" | "onNavigate" | "savedCount">) {
  return (
    <nav className="mobile-tabbar" aria-label="Bottom navigation">
      {TABS.map((tab) => {
        const Icon = tab.icon;
        const active =
          page === tab.id || (tab.id === "All questions" && page === "Revision");

        return (
          <button
            key={tab.id}
            type="button"
            className={`mobile-tab${active ? " active" : ""}`}
            onClick={() => onNavigate(tab.id)}
            aria-current={active ? "page" : undefined}
          >
            <Icon size={20} strokeWidth={active ? 2.1 : 1.7} />
            <span>{tab.label}</span>
            {tab.id === "Bookmarks" && savedCount > 0 && (
              <span className="mobile-tab-badge">{savedCount}</span>
            )}
          </button>
        );
      })}
    </nav>
  );
}

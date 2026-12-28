import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  Bookmark,
  BookOpen,
  Brain,
  ChevronRight,
  Code2,
  Command,
  Database,
  FileCode2,
  LayoutGrid,
  ListChecks,
  Menu,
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
  revisionCount: number;
  isSignedIn?: boolean;
  onOpenAuth?: () => void;
};

const PRIMARY_TABS: Array<{ id: PageId; label: string; icon: typeof LayoutGrid }> = [
  { id: "Overview", label: "Overview", icon: LayoutGrid },
  { id: "All questions", label: "Library", icon: ListChecks },
  { id: "Topics", label: "Topics", icon: BookOpen },
  { id: "Interviews", label: "Interview", icon: MessageSquareCode },
];

const MORE_ITEMS: Array<{
  id: PageId;
  label: string;
  desc: string;
  icon: typeof LayoutGrid;
}> = [
  { id: "Patterns", label: "Patterns", desc: "Problem-solving techniques", icon: Command },
  { id: "Aptitude", label: "Aptitude", desc: "Quant, verbal & reasoning", icon: Brain },
  { id: "SQL", label: "SQL", desc: "Structured query curriculum", icon: Database },
  { id: "TCS NQT", label: "TCS NQT", desc: "Placement coding sheet", icon: FileCode2 },
  { id: "Bookmarks", label: "Bookmarks", desc: "Your saved questions", icon: Bookmark },
  { id: "Revision", label: "Revision", desc: "Questions in progress", icon: Activity },
];

const MORE_PAGE_IDS = new Set<PageId>(MORE_ITEMS.map((item) => item.id));

export function MobileTopBar({
  page,
  onNavigate,
  query,
  onQueryChange,
  dark,
  onToggleTheme,
  isSignedIn,
  onOpenAuth,
}: Omit<MobileNavProps, "savedCount" | "revisionCount">) {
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
              {isSignedIn && <span className="account-dot mobile-account-dot" aria-hidden="true" />}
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
  revisionCount,
}: Pick<MobileNavProps, "page" | "onNavigate" | "savedCount" | "revisionCount">) {
  const [moreOpen, setMoreOpen] = useState(false);

  const isMoreActive = MORE_PAGE_IDS.has(page);
  const moreBadgeTotal = savedCount + revisionCount;

  useEffect(() => {
    if (!moreOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMoreOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [moreOpen]);

  // Close drawer if user resizes up to desktop
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 821px)");
    const onChange = () => {
      if (mq.matches) setMoreOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const handleSelect = (next: PageId) => {
    setMoreOpen(false);
    onNavigate(next);
  };

  return (
    <>
      <nav className="mobile-tabbar" aria-label="Bottom navigation">
        {PRIMARY_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = page === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              className={`mobile-tab${active ? " active" : ""}`}
              onClick={() => handleSelect(tab.id)}
              aria-current={active ? "page" : undefined}
            >
              <Icon size={20} strokeWidth={active ? 2.1 : 1.75} />
              <span>{tab.label}</span>
            </button>
          );
        })}

        <button
          type="button"
          className={`mobile-tab${isMoreActive || moreOpen ? " active" : ""}`}
          onClick={() => setMoreOpen((prev) => !prev)}
          aria-expanded={moreOpen}
          aria-haspopup="dialog"
          aria-label="More sections"
        >
          <Menu size={20} strokeWidth={isMoreActive || moreOpen ? 2.1 : 1.75} />
          <span>More</span>
          {moreBadgeTotal > 0 && !isMoreActive && (
            <span className="mobile-tab-dot" aria-hidden="true" />
          )}
        </button>
      </nav>

      <AnimatePresence>
        {moreOpen && (
          <motion.div
            className="mobile-more-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setMoreOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="More navigation sections"
              className="mobile-more-sheet"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 440, damping: 40 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sheet-handle" />
              <div className="mobile-more-header">
                <h3>Explore</h3>
                <button
                  type="button"
                  className="icon-action"
                  aria-label="Close menu"
                  onClick={() => setMoreOpen(false)}
                >
                  <X size={19} />
                </button>
              </div>

              <div className="mobile-more-grid">
                {MORE_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active = page === item.id;
                  const badge =
                    item.id === "Bookmarks"
                      ? savedCount
                      : item.id === "Revision"
                        ? revisionCount
                        : 0;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`mobile-more-item${active ? " active" : ""}`}
                      onClick={() => handleSelect(item.id)}
                      aria-current={active ? "page" : undefined}
                    >
                      <span className="mobile-more-icon" aria-hidden="true">
                        <Icon size={18} strokeWidth={1.85} />
                      </span>
                      <span className="mobile-more-copy">
                        <span className="mobile-more-label">{item.label}</span>
                        <span className="mobile-more-desc">{item.desc}</span>
                      </span>
                      {badge > 0 ? (
                        <span className="mobile-more-badge tabular">{badge}</span>
                      ) : (
                        <ChevronRight size={16} className="mobile-more-chevron" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

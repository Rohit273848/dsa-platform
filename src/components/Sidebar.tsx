import { motion } from "framer-motion";
import {
  Activity,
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
} from "lucide-react";
import { MotivationCard } from "../motivation/MotivationCard";
import type { ActivityEvent, QuestionSummary } from "../motivation/motivationEngine";
import type { PageId, Status } from "../utils";

type SidebarProps = {
  page: PageId;
  onNavigate: (page: PageId) => void;
  savedCount: number;
  revisionCount: number;
  questions: QuestionSummary[];
  getStatus: (q: QuestionSummary) => Status;
  activityLog: ActivityEvent[];
};

const NAV_ITEMS: Array<{ id: PageId; label: string; icon: typeof LayoutGrid }> = [
  { id: "Overview", label: "Overview", icon: LayoutGrid },
  { id: "All questions", label: "Library", icon: ListChecks },
  { id: "Topics", label: "Topics", icon: BookOpen },
  { id: "Patterns", label: "Patterns", icon: Command },
  { id: "Aptitude", label: "Aptitude", icon: Brain },
  { id: "SQL", label: "SQL", icon: Database },
  { id: "TCS NQT", label: "TCS NQT", icon: FileCode2 },
  { id: "Interviews", label: "Interviews", icon: MessageSquareCode },
  { id: "Bookmarks", label: "Bookmarks", icon: Bookmark },
  { id: "Revision", label: "Revision", icon: Activity },
];

export function Sidebar({
  page,
  onNavigate,
  savedCount,
  revisionCount,
  questions,
  getStatus,
  activityLog,
}: SidebarProps) {
  return (
    <aside className="sidebar" aria-label="Main navigation">
      <button
        type="button"
        className="brand"
        onClick={() => onNavigate("Overview")}
        aria-label="Go to Last Sheet overview"
      >
        <div className="brand-mark" aria-hidden="true">
          <Code2 size={15} strokeWidth={2.2} />
        </div>
        <div>
          <span className="brand-name">Last Sheet</span>
          <span className="brand-sub">Practice with clarity</span>
        </div>
      </button>

      <nav className="sidebar-nav">
        {NAV_ITEMS.map((item) => {
          const active = page === item.id;
          const Icon = item.icon;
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
              className={`nav-item${active ? " active" : ""}`}
              onClick={() => onNavigate(item.id)}
              aria-current={active ? "page" : undefined}
            >
              {active && (
                <motion.div
                  layoutId="sidebar-active-pill"
                  className="nav-item-bg"
                  transition={{ type: "spring", stiffness: 520, damping: 42 }}
                />
              )}
              <Icon size={17} strokeWidth={1.8} />
              <span>{item.label}</span>
              {badge > 0 && <em className="nav-count">{badge}</em>}
            </button>
          );
        })}
      </nav>

      <div className="sidebar-spacer" />

      <div className="sidebar-footer">
        <MotivationCard
          questions={questions}
          getStatus={getStatus}
          activityLog={activityLog}
        />
      </div>
    </aside>
  );
}

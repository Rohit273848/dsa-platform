import type { QuestionStatus } from "./motivation/motivationEngine";

export type Question = {
  id: number;
  category: string;
  pattern: string;
  title: string;
  difficulty: string;
  priority: string | null;
  source: string | null;
  initialStatus: string | null;
  originalNote: string | null;
  leetcodeUrl?: string | null;
  leetcodeLinkType?: string | null;
  gfgUrl?: string | null;
  gfgLinkType?: string | null;
  linkStatus?: string | null;
  linkResearchNote?: string | null;
};

export function isDirectLink(url?: string | null): boolean {
  return Boolean(url && !url.includes("google.com/search"));
}

export type Status = QuestionStatus;

export type PageId =
  | "Overview"
  | "All questions"
  | "Topics"
  | "Patterns"
  | "Aptitude"
  | "SQL"
  | "Bookmarks"
  | "Revision";

export const MUST_DO = "⭐ Must Do";

export function formatCategory(name: string): string {
  return name.replace(/^\d+\.\s*/, "");
}

export function getInitialStatus(q: Question): Status {
  if (
    q.initialStatus === "Done" ||
    q.initialStatus === "In Progress" ||
    q.initialStatus === "Not Started"
  ) {
    return q.initialStatus;
  }
  return "Not Started";
}

export function readStore<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function formatRelativeTime(timestamp: number): string {
  const diffMs = Date.now() - timestamp;
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days}d ago`;
  return new Date(timestamp).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
}

export const DIFFICULTY_RANK: Record<string, number> = {
  Basic: 0,
  Easy: 1,
  Medium: 2,
  Hard: 3,
};

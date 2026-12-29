import { api } from "./api";
import type { BackendActivity } from "./activityService";
import type { LearningSummary } from "./learningService";

export type DashboardStats = {
  totalSolved: number;
  totalAttempted: number;
  inProgressCount: number;
  remainingQuestions: number | null;
  totalBookmarks: number;
  currentStreak: number;
  longestStreak: number;
  topicProgress: Array<{ topic: string; solved: number; attempted: number }>;
  difficultyProgress: Array<{
    difficulty: string;
    solved: number;
    attempted: number;
  }>;
  dailySolved: Array<{ date: string; solved: number }>;
  recentActivity: BackendActivity[];
  learningSummary?: LearningSummary;
};

export async function fetchDashboard(
  totalQuestions?: number
): Promise<DashboardStats> {
  const { data } = await api.get<{
    success: boolean;
    dashboard: DashboardStats;
  }>("/dashboard", {
    params:
      typeof totalQuestions === "number" ? { totalQuestions } : undefined,
  });
  return data.dashboard;
}

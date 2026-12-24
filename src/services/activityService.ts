import { api } from "./api";

export type BackendActivityType =
  | "question_attempted"
  | "question_solved"
  | "question_failed"
  | "topic_visited"
  | "bookmark_added"
  | "bookmark_removed"
  | "compiler_used";

export type BackendActivity = {
  _id: string;
  userId: string;
  type: BackendActivityType;
  resourceId: string;
  topic: string | null;
  metadata: Record<string, unknown>;
  createdAt: string;
};

export type ActivitySummary = {
  totalActivities: number;
  activeDays: number;
  byType: Record<string, number>;
};

export async function recordActivity(payload: {
  type: BackendActivityType;
  resourceId: number | string;
  topic?: string;
  metadata?: Record<string, unknown>;
}): Promise<BackendActivity> {
  const { data } = await api.post<{
    success: boolean;
    activity: BackendActivity;
  }>("/activity", {
    ...payload,
    resourceId: String(payload.resourceId),
  });
  return data.activity;
}

export async function fetchActivities(params?: {
  limit?: number;
  type?: BackendActivityType;
}): Promise<BackendActivity[]> {
  const { data } = await api.get<{
    success: boolean;
    activities: BackendActivity[];
  }>("/activity", { params });
  return data.activities;
}

export async function fetchActivitySummary(): Promise<ActivitySummary> {
  const { data } = await api.get<{
    success: boolean;
    summary: ActivitySummary;
  }>("/activity/summary");
  return data.summary;
}

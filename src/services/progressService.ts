import { api } from "./api";
import type { Status } from "../utils";

export type BackendProgressStatus = "not_started" | "attempted" | "solved";

export type ProgressRecord = {
  _id: string;
  userId: string;
  questionId: string;
  topic: string;
  difficulty: string;
  status: BackendProgressStatus;
  attempts: number;
  firstAttemptedAt: string | null;
  lastAttemptedAt: string | null;
  solvedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export function toFrontendStatus(status: BackendProgressStatus): Status {
  if (status === "solved") return "Done";
  if (status === "attempted") return "In Progress";
  return "Not Started";
}

export function toBackendStatus(status: Status): BackendProgressStatus {
  if (status === "Done") return "solved";
  if (status === "In Progress") return "attempted";
  return "not_started";
}

export async function fetchAllProgress(): Promise<ProgressRecord[]> {
  const { data } = await api.get<{
    success: boolean;
    progress: ProgressRecord[];
  }>("/progress");
  return data.progress;
}

export async function fetchQuestionProgress(
  questionId: number | string
): Promise<ProgressRecord> {
  const { data } = await api.get<{
    success: boolean;
    progress: ProgressRecord;
  }>(`/progress/${encodeURIComponent(String(questionId))}`);
  return data.progress;
}

export async function markQuestionAttempted(payload: {
  questionId: number | string;
  topic?: string;
  difficulty?: string;
  outcome?: "attempted" | "failed";
}): Promise<ProgressRecord> {
  const { data } = await api.post<{
    success: boolean;
    progress: ProgressRecord;
  }>("/progress/attempt", {
    ...payload,
    questionId: String(payload.questionId),
  });
  return data.progress;
}

export async function markQuestionSolved(payload: {
  questionId: number | string;
  topic?: string;
  difficulty?: string;
}): Promise<ProgressRecord> {
  const { data } = await api.post<{
    success: boolean;
    progress: ProgressRecord;
  }>("/progress/solve", {
    ...payload,
    questionId: String(payload.questionId),
  });
  return data.progress;
}

export async function resetQuestionProgress(
  questionId: number | string
): Promise<ProgressRecord | null> {
  const { data } = await api.post<{
    success: boolean;
    progress: ProgressRecord | null;
  }>("/progress/reset", {
    questionId: String(questionId),
  });
  return data.progress;
}

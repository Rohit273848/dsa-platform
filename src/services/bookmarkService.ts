import { api } from "./api";

export type BookmarkRecord = {
  _id: string;
  userId: string;
  questionId: string;
  createdAt: string;
};

export async function fetchBookmarks(): Promise<BookmarkRecord[]> {
  const { data } = await api.get<{
    success: boolean;
    bookmarks: BookmarkRecord[];
  }>("/bookmarks");
  return data.bookmarks;
}

export async function addBookmark(
  questionId: number | string
): Promise<BookmarkRecord> {
  const { data } = await api.post<{
    success: boolean;
    bookmark: BookmarkRecord;
  }>("/bookmarks", { questionId: String(questionId) });
  return data.bookmark;
}

export async function removeBookmark(
  questionId: number | string
): Promise<void> {
  await api.delete(`/bookmarks/${encodeURIComponent(String(questionId))}`);
}

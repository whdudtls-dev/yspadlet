import type { Memo } from "@/lib/types";

const MEMO_STORE_KEY = "mindlet-local-memos";

function readStore(): Memo[] {
  if (typeof window === "undefined") return [];

  try {
    const raw = window.localStorage.getItem(MEMO_STORE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Memo[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeStore(memos: Memo[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(MEMO_STORE_KEY, JSON.stringify(memos));
}

export function listLocalMemos(): Memo[] {
  return readStore();
}

export function createLocalMemo(input: { title: string; content: string; passwordHash: string }) {
  const memos = readStore();
  const memo: Memo = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    title: input.title,
    content: input.content,
    created_at: new Date().toISOString(),
  };

  const next = [memo, ...memos];
  writeStore(next);
  return memo;
}

export function deleteLocalMemo(id: string) {
  const memos = readStore();
  const next = memos.filter((memo) => memo.id !== id);
  writeStore(next);
  return next;
}

export function clearLocalMemos() {
  writeStore([]);
}

export function hasLocalStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

import { WatchlistItem } from "@/types";

export async function getWatchlist(): Promise<WatchlistItem[]> {
  const res = await fetch("/api/watchlist");
  if (!res.ok) throw new Error("Failed to fetch watchlist");
  const data = await res.json();
  return data.watchlist ?? [];
}

export async function addToWatchlist(
  item: Omit<WatchlistItem, "addedAt">,
): Promise<WatchlistItem[]> {
  const res = await fetch("/api/watchlist", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(item),
  });
  if (!res.ok) throw new Error("Failed to add to watchlist");
  const data = await res.json();
  return data.watchlist ?? [];
}

export async function removeFromWatchlist(
  id: number,
): Promise<WatchlistItem[]> {
  const res = await fetch("/api/watchlist", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id }),
  });
  if (!res.ok) throw new Error("Failed to remove from watchlist");
  const data = await res.json();
  return data.watchlist ?? [];
}

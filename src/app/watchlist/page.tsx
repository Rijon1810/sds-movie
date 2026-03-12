"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useWatchlist } from "@/hooks/useWatchlist";
import WatchlistHeader from "@/components/watchlist/WatchlistHeader";
import WatchlistCard from "@/components/watchlist/WatchlistCard";
import WatchlistEmpty from "@/components/watchlist/WatchlistEmpty";

export default function WatchlistPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const { watchlist, loadingWatchlist, fetchWatchlist, removeFromWatchlist } =
    useWatchlist();

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/login");
      return;
    }
    if (user) fetchWatchlist();
  }, [user, authLoading, fetchWatchlist, router]);

  if (authLoading || (!user && !authLoading)) {
    return (
      <div
        className="flex items-center justify-center min-h-[calc(100vh-4rem)]"
        role="status"
      >
        <Loader2
          size={32}
          className="text-red-500 animate-spin"
          aria-hidden="true"
        />
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] px-4 py-10 max-w-7xl mx-auto">
      <WatchlistHeader count={watchlist.length} loading={loadingWatchlist} />

      {loadingWatchlist && (
        <div className="flex items-center justify-center py-20" role="status">
          <Loader2
            size={32}
            className="text-red-500 animate-spin"
            aria-hidden="true"
          />
          <span className="ml-3 text-gray-400">Loading your watchlist…</span>
        </div>
      )}

      {!loadingWatchlist && watchlist.length === 0 && <WatchlistEmpty />}

      {!loadingWatchlist && watchlist.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 stagger-children">
          {watchlist.map((item) => (
            <WatchlistCard
              key={item.id}
              item={item}
              onRemove={removeFromWatchlist}
            />
          ))}
        </div>
      )}
    </div>
  );
}

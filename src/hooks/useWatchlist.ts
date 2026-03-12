'use client';

import { useState, useCallback } from 'react';
import { WatchlistItem } from '@/types';
import { useAuth } from '@/context/AuthContext';
import {
  getWatchlist,
  addToWatchlist as addAction,
  removeFromWatchlist as removeAction,
} from '@/actions/watchlistActions';

export function useWatchlist() {
  const { user } = useAuth();
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([]);
  const [loadingWatchlist, setLoadingWatchlist] = useState(false);

  const fetchWatchlist = useCallback(async () => {
    if (!user) return;
    setLoadingWatchlist(true);
    try {
      const items = await getWatchlist();
      setWatchlist(items);
    } catch {
      // silent — user stays on page
    } finally {
      setLoadingWatchlist(false);
    }
  }, [user]);

  const addToWatchlist = async (item: Omit<WatchlistItem, 'addedAt'>) => {
    try {
      const items = await addAction(item);
      setWatchlist(items);
    } catch {
      // silent
    }
  };

  const removeFromWatchlist = async (id: number) => {
    try {
      const items = await removeAction(id);
      setWatchlist(items);
    } catch {
      // silent
    }
  };

  const isInWatchlist = (id: number) => watchlist.some((item) => item.id === id);

  return { watchlist, loadingWatchlist, fetchWatchlist, addToWatchlist, removeFromWatchlist, isInWatchlist };
}

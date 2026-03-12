'use client';

import { useState, useCallback } from 'react';
import { WatchlistItem } from '@/types';
import { useAuth } from '@/context/AuthContext';

export function useWatchlist() {
  const { user } = useAuth();
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([]);
  const [loadingWatchlist, setLoadingWatchlist] = useState(false);

  const fetchWatchlist = useCallback(async () => {
    if (!user) return;
    setLoadingWatchlist(true);
    try {
      const res = await fetch('/api/watchlist');
      if (res.ok) {
        const data = await res.json();
        setWatchlist(data.watchlist ?? []);
      }
    } finally {
      setLoadingWatchlist(false);
    }
  }, [user]);

  const addToWatchlist = async (item: Omit<WatchlistItem, 'addedAt'>) => {
    const res = await fetch('/api/watchlist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item),
    });
    if (res.ok) {
      const data = await res.json();
      setWatchlist(data.watchlist ?? []);
    }
  };

  const removeFromWatchlist = async (id: number) => {
    const res = await fetch('/api/watchlist', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      const data = await res.json();
      setWatchlist(data.watchlist ?? []);
    }
  };

  const isInWatchlist = (id: number) => watchlist.some((item) => item.id === id);

  return { watchlist, loadingWatchlist, fetchWatchlist, addToWatchlist, removeFromWatchlist, isInWatchlist };
}

import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/lib/jwt";
import { getWatchlist, setWatchlist } from "@/lib/mockDb";
import { WatchlistItem } from "@/types";

async function getUserId(request: NextRequest): Promise<string | null> {
  try {
    const token = request.cookies.get("auth_token")?.value;
    if (!token) return null;
    const payload = await verifyToken(token);
    return payload.userId;
  } catch {
    return null;
  }
}

export async function GET(request: NextRequest) {
  const userId = await getUserId(request);
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const list = getWatchlist(userId);
  return NextResponse.json({ watchlist: list });
}

export async function POST(request: NextRequest) {
  const userId = await getUserId(request);
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body: WatchlistItem = await request.json();
  const list = getWatchlist(userId);
  const exists = list.some((item) => item.id === body.id);
  if (exists) {
    return NextResponse.json({
      message: "Already in watchlist",
      watchlist: list,
    });
  }
  const updated = [...list, { ...body, addedAt: new Date().toISOString() }];
  setWatchlist(userId, updated);
  return NextResponse.json({
    message: "Added to watchlist",
    watchlist: updated,
  });
}

export async function DELETE(request: NextRequest) {
  const userId = await getUserId(request);
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await request.json();
  const list = getWatchlist(userId);
  const updated = list.filter((item) => item.id !== id);
  setWatchlist(userId, updated);
  return NextResponse.json({
    message: "Removed from watchlist",
    watchlist: updated,
  });
}

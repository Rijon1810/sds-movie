import { User } from '@/types';

// In-memory store (resets on server restart - mock behavior)
// In production this would be a real database
const users: User[] = [
  {
    id: '1',
    email: 'demo@example.com',
    name: 'Demo User',
    password: '$2b$10$XK9gj4v.hzKUzQpOnkko2OaShXY4/HeTfoKbEPKKy1J1rqsvHjgZm', // demo123
  },
];

// We keep a separate watchlist store: { [userId]: WatchlistItem[] }
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const watchlists: Record<string, any[]> = {};

export function getUsers(): User[] {
  return users;
}

export function getUserByEmail(email: string): User | undefined {
  return users.find((u) => u.email === email);
}

export function getUserById(id: string): User | undefined {
  return users.find((u) => u.id === id);
}

export function createUser(email: string, name: string, hashedPassword: string): User {
  const user: User = {
    id: Date.now().toString(),
    email,
    name,
    password: hashedPassword,
  };
  users.push(user);
  return user;
}

export function getWatchlist(userId: string) {
  return watchlists[userId] ?? [];
}

export function setWatchlist(userId: string, list: unknown[]) {
  watchlists[userId] = list as never[];
}

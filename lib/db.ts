/**
 * D1 Database Client
 * Works with Cloudflare D1 for production, local fallback for development
 */

interface Database {
  prepare: (query: string) => PreparedStatement;
  exec: (query: string) => Promise<any>;
  batch: (statements: any[]) => Promise<any>;
}

interface PreparedStatement {
  bind: (...values: any[]) => PreparedStatement;
  first: () => Promise<any>;
  all: () => Promise<{ results: any[] }>;
  run: () => Promise<any>;
  _values?: any[];
}

// For local development, use an in-memory database
let localDb: Database | null = null;

function getLocalDb(): Database {
  if (typeof window !== "undefined") {
    return {
      prepare: () => ({
        bind: () => ({
          bind: () => ({ bind: () => ({}) } as any) as any,
          first: () => Promise.resolve(null),
          all: () => Promise.resolve({ results: [] }),
          run: () => Promise.resolve({}),
        } as any) as any,
        first: () => Promise.resolve(null),
        all: () => Promise.resolve({ results: [] }),
        run: () => Promise.resolve({}),
      } as PreparedStatement) as PreparedStatement,
      exec: () => Promise.resolve({}),
      batch: () => Promise.resolve({}),
    };
  }

  if (!localDb) {
    localDb = {
      _data: {
        users: new Map(),
        entries: new Map(),
        memories: new Map(),
        petMessages: [] as any[],
        friendships: [] as any[],
        comments: [] as any[],
        decorations: [] as any[],
        subscriptions: [] as any[],
      },
      prepare(query: string) {
        return {
          _query: query,
          _values: [] as any[],
          bind(...values: any[]): PreparedStatement {
            this._values = values;
            return this as any;
          },
          async first() {
            return this.all().then((r: any) => r.results[0]);
          },
          async all() {
            const results: any[] = [];
            return { results };
          },
          async run() {
            return { success: true, meta: { last_row_id: 1 } };
          },
        } as PreparedStatement;
      },
      async exec(query: string) {
        return { success: true };
      },
      async batch(statements: any[]) {
        return statements.map(() => ({ success: true }));
      },
    } as Database;
  }
  return localDb;
}

// Mock database with in-memory storage for development
const mockData = {
  users: new Map<string, any>(),
  entries: new Map<string, any>(),
  memories: new Map<string, any>(),
  petMessages: [] as any[],
  friendships: [] as any[],
  comments: [] as any[],
  decorations: [] as any[],
  subscriptions: [] as any[],
};

export const db: Database =
  (globalThis as any).D1_DATABASE || getLocalDb();

// Helper functions
export async function getUserById(id: string) {
  const user = mockData.users.get(id);
  return user || null;
}

export async function getUserByEmail(email: string) {
  for (const user of mockData.users.values()) {
    if (user.email === email) return user;
  }
  return null;
}

export async function createUser(user: any) {
  mockData.users.set(user.id, user);
  return user;
}

export async function getEntriesByUserId(userId: string, limit = 10) {
  const allEntries = Array.from(mockData.entries.values())
    .filter((e) => e.user_id === userId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);
  return allEntries;
}

export async function getTodayEntry(userId: string) {
  const today = new Date().toISOString().split("T")[0];
  for (const entry of mockData.entries.values()) {
    if (entry.user_id === userId && entry.date === today) {
      return entry;
    }
  }
  return null;
}

export async function createEntry(entry: any) {
  mockData.entries.set(entry.id, entry);
  return entry;
}

export async function getMemoriesByUserId(userId: string) {
  return Array.from(mockData.memories.values())
    .filter((m) => m.user_id === userId)
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
}

export async function createMemory(memory: any) {
  mockData.memories.set(memory.id, memory);
  return memory;
}

export async function getPetMessages(userId: string, limit = 50) {
  return mockData.petMessages
    .filter((m) => m.user_id === userId)
    .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime())
    .slice(-limit);
}

export async function addPetMessage(message: any) {
  mockData.petMessages.push(message);
  return message;
}

export async function getFriends(userId: string) {
  const friendIds = mockData.friendships
    .filter((f) => f.user_id === userId && f.status === "accepted")
    .map((f) => f.friend_id);

  return friendIds.map((id) => mockData.users.get(id)).filter(Boolean);
}

export async function getCommentsByEntry(entryId: string) {
  return mockData.comments
    .filter((c) => c.entry_id === entryId)
    .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime());
}

export async function addComment(comment: any) {
  mockData.comments.push(comment);
  return comment;
}

export async function getSubscription(userId: string) {
  return mockData.subscriptions.find((s) => s.user_id === userId) || null;
}

export async function createSubscription(subscription: any) {
  mockData.subscriptions.push(subscription);
  return subscription;
}

export async function updateSubscriptionStatus(
  userId: string,
  status: string
) {
  const sub = mockData.subscriptions.find((s) => s.user_id === userId);
  if (sub) {
    sub.status = status as any;
  }
  return sub;
}

// Initialize mock user for testing
if (!mockData.users.has("mock-user-1")) {
  mockData.users.set("mock-user-1", {
    id: "mock-user-1",
    email: "user@starnest.com",
    name: "Star Traveler",
    avatar_url: null,
    membership_type: "free",
    privacy_level: "private",
    created_at: new Date().toISOString(),
  });
}
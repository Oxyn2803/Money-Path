import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const databaseUrl = process.env.DATABASE_URL;

export const hasDatabase = Boolean(databaseUrl);

const globalForDb = globalThis as typeof globalThis & {
  __arenaNextJsPostgresqlPool?: Pool;
};

export const pool: Pool | null = databaseUrl
  ? globalForDb.__arenaNextJsPostgresqlPool ?? new Pool({ connectionString: databaseUrl })
  : null;

if (pool && process.env.NODE_ENV !== "production") {
  globalForDb.__arenaNextJsPostgresqlPool = pool;
}

const unavailableDatabase = new Proxy({} as ReturnType<typeof drizzle>, {
  get(_target, property) {
    if (property === "then") return undefined;
    throw new Error(
      "DATABASE_URL is not configured. Database-backed features are unavailable in this environment.",
    );
  },
});

export const db: ReturnType<typeof drizzle> = pool ? drizzle(pool) : unavailableDatabase;

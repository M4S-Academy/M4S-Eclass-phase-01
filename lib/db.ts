// lib/db.ts
import { Pool } from "pg";

declare global {
  // Prevent multiple pool instances in development (hot reload)
  // eslint-disable-next-line no-var
  var _pgPool: Pool | undefined;
}

const pool =
  global._pgPool ??
  new Pool({
    host:     process.env.DB_HOST     || "localhost",
    port:     parseInt(process.env.DB_PORT || "5432"),
    database: process.env.DB_NAME     || "postgres",
    user:     process.env.DB_USER     || "postgres",
    password: process.env.DB_PASSWORD || "",
    max: 10,                // max pool connections
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000,
  });

if (process.env.NODE_ENV !== "production") {
  global._pgPool = pool;
}

export default pool;

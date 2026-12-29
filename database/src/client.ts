import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "./schema";

export function createDatabase(connectionString: string) {
  if (!connectionString.trim()) {
    throw new Error("A PostgreSQL connection string is required.");
  }

  const client = postgres(connectionString, {
    // Supabase transaction poolers do not support prepared statements.
    prepare: false,

    // Keep connection usage conservative for serverless environments.
    max: 1,

    idle_timeout: 20,
    connect_timeout: 10,
  });

  const db = drizzle(client, { schema });

  return { db, client };
}

export type DatabaseInstance = ReturnType<typeof createDatabase>;

let databaseInstance: DatabaseInstance | undefined;

export function getDatabase() {
  if (!databaseInstance) {
    const connectionString = process.env["DATABASE_URL"];

    if (!connectionString) {
      throw new Error("DATABASE_URL is not configured. Set it in the application environment.");
    }

    databaseInstance = createDatabase(connectionString);
  }

  return databaseInstance.db;
}

export async function closeDatabase() {
  if (!databaseInstance) {
    return;
  }

  const instance = databaseInstance;
  databaseInstance = undefined;

  await instance.client.end();
}

export type Database = ReturnType<typeof getDatabase>;

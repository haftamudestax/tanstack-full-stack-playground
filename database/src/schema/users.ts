import { relations } from "drizzle-orm";
import { pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { authUsers } from "drizzle-orm/supabase";

import { tasks } from "./tasks";

export const users = pgTable("users", {
  // Reuse the UUID managed by Supabase Auth.
  id: uuid("id")
    .primaryKey()
    .references(() => authUsers.id, {
      onDelete: "cascade",
    }),

  displayName: varchar("display_name", {
    length: 120,
  }),

  avatarUrl: varchar("avatar_url", {
    length: 2048,
  }),

  createdAt: timestamp("created_at", {
    withTimezone: true,
  })
    .defaultNow()
    .notNull(),

  updatedAt: timestamp("updated_at", {
    withTimezone: true,
  })
    .defaultNow()
    .notNull(),
});

export const usersRelations = relations(users, ({ many }) => ({
  tasks: many(tasks),
}));

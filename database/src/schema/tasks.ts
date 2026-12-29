import {
  index,
  pgEnum,
  pgTable,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
  text,
} from "drizzle-orm/pg-core";

import { users } from "./users";

export const taskStatusEnum = pgEnum("task_status", ["open", "in_progress", "completed"]);

export const tasks = pgTable(
  "tasks",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, {
        onDelete: "cascade",
      }),

    title: varchar("title", { length: 200 }).notNull(),

    description: text("description"),

    status: taskStatusEnum("status").default("open").notNull(),

    dueAt: timestamp("due_at", {
      withTimezone: true,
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
  },
  (table) => [
    index("tasks_user_id_index").on(table.userId),

    index("tasks_status_index").on(table.status),

    uniqueIndex("tasks_user_title_unique").on(table.userId, table.title),
  ],
);

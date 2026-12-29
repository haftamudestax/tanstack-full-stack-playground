// import "dotenv/config";

// import { eq } from "drizzle-orm";

// import { createDatabase } from "../src/client";
// import { users } from "../src/schema/users";
// import { tasks } from "../src/schema/tasks";
// import { tags } from "../src/schema/tags";
// import { taskTags } from "../src/schema/task-tags";

// const connectionString = process.env["DATABASE_URL"];
// const seedUserId = process.env["SUPABASE_SEED_USER_ID"];

// if (!connectionString) {
//   throw new Error("DATABASE_URL is required to run database seeds.");
// }

// if (!seedUserId) {
//   throw new Error(
//     "SUPABASE_SEED_USER_ID is required. Provide an existing Supabase Auth user UUID.",
//   );
// }

// const { db, client } = createDatabase(connectionString);

// const sampleTags = [
//   { name: "TanStack" },
//   { name: "Frontend" },
//   { name: "Backend" },
//   { name: "Database" },
// ];

// const sampleTasks = [
//   {
//     title: "Learn TanStack Start",
//     description: "Understand the TanStack Start framework.",
//     status: "completed" as const,
//   },
//   {
//     title: "Implement database integration",
//     description: "Connect PostgreSQL with Drizzle ORM.",
//     status: "in_progress" as const,
//   },
//   {
//     title: "Explore TanStack Query",
//     description: "Learn server-state management and caching.",
//     status: "open" as const,
//   },
// ];

// async function seed() {
//   await db.transaction(async (tx) => {
//     // Create the application profile for an existing Auth user.
//     await tx
//       .insert(users)
//       .values({
//         id: seedUserId,
//         displayName: "Playground User",
//       })
//       .onConflictDoNothing();

//     // Insert demonstration tags.
//     await tx.insert(tags).values(sampleTags).onConflictDoNothing();

//     // Insert demonstration tasks.
//     await tx
//       .insert(tasks)
//       .values(
//         sampleTasks.map((task) => ({
//           ...task,
//           userId: seedUserId,
//         })),
//       )
//       .onConflictDoNothing();

//     // Retrieve saved tasks and tags.
//     const savedTasks = await tx
//       .select({
//         id: tasks.id,
//         title: tasks.title,
//       })
//       .from(tasks)
//       .where(eq(tasks.userId, seedUserId));

//     const savedTags = await tx
//       .select({
//         id: tags.id,
//         name: tags.name,
//       })
//       .from(tags);

//     const tagIds = new Map(
//       savedTags.map((tag) => [tag.name, tag.id]),
//     );

//     // Associate demonstration tasks with tags.
//     const associations = savedTasks.flatMap((task) => {
//       const tagName =
//         task.title === "Learn TanStack Start"
//           ? "TanStack"
//           : task.title === "Implement database integration"
//             ? "Database"
//             : "Backend";

//       const tagId = tagIds.get(tagName);

//       return tagId
//         ? [{ taskId: task.id, tagId }]
//         : [];
//     });

//     if (associations.length > 0) {
//       await tx
//         .insert(taskTags)
//         .values(associations)
//         .onConflictDoNothing();
//     }
//   });

//   console.log("Database seed completed successfully.");
// }

// try {
//   await seed();
// } finally {
//   await client.end();
// }

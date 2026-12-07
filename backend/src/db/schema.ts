import { pgTable, pgEnum, uuid, text, timestamp, primaryKey } from "drizzle-orm/pg-core";

export const roleEnum = pgEnum("role", ["user", "expert", "admin"]);

export const users = pgTable("users", {
  id: uuid().primaryKey().defaultRandom(),
  name: text().notNull(),
  email: text().notNull().unique(),
  passwordHash: text().notNull(),
  role: roleEnum().notNull().default("user"),
});

export const sessions = pgTable("sessions", {
  id: text().primaryKey(),
  userId: uuid().notNull().references(() => users.id),
  expiresAt: timestamp().notNull(),
});

export const forumPosts = pgTable("forum_posts", {
  id: uuid().primaryKey().defaultRandom(),
  authorId: uuid().notNull().references(() => users.id),
  title: text().notNull(),
  content: text().notNull(),
  createdAt: timestamp().notNull().defaultNow(),
});

export const forumComments = pgTable("forum_comments", {
  id: uuid().primaryKey().defaultRandom(),
  postId: uuid().notNull().references(() => forumPosts.id),
  authorId: uuid().notNull().references(() => users.id),
  content: text().notNull(),
  createdAt: timestamp().notNull().defaultNow(),
});

export const forumLikes = pgTable("forum_likes", {
  postId: uuid().notNull().references(() => forumPosts.id),
  userId: uuid().notNull().references(() => users.id),
}, (t) => [primaryKey({ columns: [t.postId, t.userId] })]);

export const appointments = pgTable("appointments", {
  id: uuid().primaryKey().defaultRandom(),
  userId: uuid().notNull().references(() => users.id),
  expertId: uuid().notNull().references(() => users.id),
  startTime: timestamp().notNull(),
  status: text().notNull().default("pending"),
});
import { drizzle } from "drizzle-orm/node-postgres";
import { pool } from "./db/client.js";
import { appointments, users } from "./db/schema.js";
import { desc, eq } from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";

const db = drizzle(pool, { casing: "snake_case" });
const experts = alias(users, "experts");

export async function listAppointmentsForUser(userId: string) {
  return db
    .select({
      id: appointments.id,
      startTime: appointments.startTime,
      status: appointments.status,
      userName: users.name,
      expertName: experts.name,
    })
    .from(appointments)
    .innerJoin(users, eq(appointments.userId, users.id))
    .innerJoin(experts, eq(appointments.expertId, experts.id))
    .where(eq(appointments.userId, userId))
    .orderBy(desc(appointments.startTime), desc(appointments.id));
}
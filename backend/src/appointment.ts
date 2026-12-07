import { drizzle } from "drizzle-orm/node-postgres";
import { pool } from "./db/client.js";
import { appointments, users } from "./db/schema.js";
import { desc, eq } from "drizzle-orm";

type UserName = {
  id: string;
  name: string;
};

export function buildNameMap(users: UserName[]): Map<string, string> {
  const names = new Map<string, string>();

  for (const user of users) {
    names.set(user.id, user.name);
  }

  return names;
}

const db = drizzle(pool, { casing: "snake_case" });

export async function loadNameMap() {
  const rows = await db
    .select({ id: users.id, name: users.name })
    .from(users);

  return buildNameMap(rows);
}

export async function listAppointmentsForUser(userId: string) {
  const rows = await db
    .select()
    .from(appointments)
    .where(eq(appointments.userId, userId))
    .orderBy(desc(appointments.startTime), desc(appointments.id));

  const names = await loadNameMap();

  return rows.map((row) => {
    const userName = names.get(row.userId);
    const expertName = names.get(row.expertId);

    if (userName === undefined || expertName === undefined) {
      throw new Error(`Nama pengguna atau expert tidak ditemukan untuk appointment ${row.id}`);
    }

    return {
      id: row.id,
      startTime: row.startTime,
      status: row.status,
      userName,
      expertName,
    };
  });
}
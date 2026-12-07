import { drizzle } from "drizzle-orm/node-postgres";
import { pool } from "./client.js";
import { appointments, users } from "./schema.js";
import { sql } from "drizzle-orm";

function seedId(n: number): string {
  const suffix = String(n).padStart(12, "0");
  return `00000000-0000-4000-8000-${suffix}`;
}


const seedUsers = Array.from({ length: 10_000 }, (_, i) => {
  const n = i + 1;

  return {
    id: seedId(n),
    name: `User ${n}`,
    email: `user-${n}@seed.invalid`,
    passwordHash: "disabled",
    role: n < 101 ? "expert" as const : "user" as const,
  };
});
  
const seedAppointments = Array.from({ length: 16 }, (_, i) => ({
  id: seedId(10_001 + i),
  userId: seedId(i < 10 ? 101 : 102),
  expertId: seedId(i + 1),
  startTime: new Date(Date.UTC(2026, 11, 7 + i, 9))
}));


const db = drizzle(pool, { casing: "snake_case" });

try {
  await db.transaction(async (tx) => {
    await tx.insert(users)
      .values(seedUsers)
      .onConflictDoNothing({ target: users.id });

    await tx.insert(appointments)
      .values(seedAppointments)
      .onConflictDoUpdate({
        target: appointments.id,
        set: { startTime: sql`excluded.start_time` },
    });
  });
} finally {
  await pool.end();
}
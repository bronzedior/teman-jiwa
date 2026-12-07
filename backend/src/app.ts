import Fastify from "fastify";
import { listAppointmentsForUser } from "./appointment.js";

type Pinger = { query: (sql: string) => Promise<unknown> };

export function buildApp(pool: Pinger) {
  const app = Fastify({ logger: process.env.NODE_ENV !== "test" });
  const sha = process.env.GIT_SHA ?? "dev";

  app.get("/api/health", async (_req, reply) => {
    try {
      await pool.query("SELECT 1");
      return { status: "ok", sha };
    } catch {
      return reply.code(503).send({ status: "db_down", sha });
    }
  });

  app.get("/api/appointments", async () => {
    const userId = "00000000-0000-4000-8000-000000000101";
    return listAppointmentsForUser(userId);
  });
  
  return app;
}

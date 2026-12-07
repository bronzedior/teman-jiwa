import { buildApp } from "./app.js";
import { pool } from "./db/client.js";

const app = buildApp(pool);

pool.on("error", (err) => {
  app.log.error({ err }, "Koneksi idle Postgres terputus");
});

for (const sig of ["SIGTERM", "SIGINT"]) {
  process.on(sig, async () => {
    await app.close(); 
    await pool.end();
    process.exit(0);
  });
}

await app.listen({ host: "0.0.0.0", port: Number(process.env.PORT ?? 3000) });
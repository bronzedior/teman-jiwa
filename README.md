# Teman Jiwa

Frontend React/Vite menyimpan data di browser. Backend Fastify memakai PostgreSQL 18 untuk studi kasus daftar appointment.

## Backend lokal

Dari root repo, salin `.env.example` ke `.env` saat pertama kali menjalankan aplikasi.

```sh
docker compose run --build --rm backend npm run db:migrate &&
  docker compose up -d backend
curl -fsS --retry 5 --retry-connrefused http://127.0.0.1:3000/api/health
```

## Frontend lokal

```sh
npm --prefix frontend ci
npm --prefix frontend run dev
```

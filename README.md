# Teman Jiwa

Teman Jiwa is a mental wellness web app where users could explore self-help modules, take quizzes, discuss topics in a community forum, and book appointments with experts. This fork keep appointment workflows to explore study case measuring PostgreSQL query performance.

## Appointment list benchmark

How long does it take to return 10 appointments with the names of the user and each expert? In the baseline implementation, `GET /api/appointments` fetches the 10 appointments for a fictional user (User 101), then reads IDs and names for all 10,000 seeded users. 

The k6 test uses 100 virtual users, each waiting one second between requests. Each request must return HTTP 200 and match the saved baseline response.

| Metric | Before | After |
| --- | --- | --- |
| p95 response time | 33.94 ms | 15,28 ms |

The reported value is the 95th percentile of k6's `http_req_duration` during the one-minute run.

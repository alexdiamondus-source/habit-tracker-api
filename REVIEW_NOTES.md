# Reviewer notes

I chose the Habit Tracker scenario because it has a small API surface but enough backend-specific behavior to review carefully: user ownership, one check-in per calendar day, archived resources, and streak calculations.

A few implementation choices were deliberate:

- I store check-in dates as PostgreSQL `DATE` / Sequelize `DATEONLY` values, represented as `YYYY-MM-DD` strings in TypeScript.
- I use UTC days for this assignment to keep behavior deterministic across machines. In a real product I would add a user timezone and derive the local habit day from that.
- The unique index on `(habit_id, date)` is the final protection against duplicate check-ins. The service translates that database error into a user-friendly `409 Conflict`.
- The streak calculation is a pure function with unit tests because date logic is easy to get subtly wrong.
- I return `404` for resources not owned by the authenticated user so another user's ids are not leaked.

I used AI assistance while preparing the project and kept the assistant guidance files in the repository, as requested by the assignment. The final code is intentionally small enough to read without relying on generated scaffolding.

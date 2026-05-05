# CLAUDE.md

Notes I would keep for an AI coding assistant while working on this repository.
The goal is not to generate more code than needed; the goal is to protect the parts of the assignment that matter most.

## Guardrails

- Keep TypeScript strict mode on.
- Keep the API scoped to the Habit Tracker option.
- Do not leave commented-out experiments or console logging in `src`.
- Validate every request body through DTOs.
- Treat authorization as a first-class rule: a user can only act on habits they own.

## How to make changes

- Keep controllers thin. They should translate HTTP input into service calls.
- Put business rules in services or small pure helpers.
- Prefer a small tested helper over clever inline date math.
- Return `404` when a resource is not owned by the user, so the API does not leak another user's ids.
- Add comments only for decisions that are easy to misunderstand, especially date/streak logic and race-condition handling.

## Current tradeoffs

- Sequelize `sync` is enabled through `DB_SYNC` for quick local review. I would use migrations in a production service.
- Check-ins are stored by UTC day. A production app would probably store a user timezone and calculate the user's local day before writing the `DATEONLY` value.
- The streak calculation is intentionally kept outside Sequelize so it is easy to unit test and review.

# Habit Tracker API

REST API for the Cobra Studio backend assignment, using **Option C - Habit Tracker**.

I kept the project intentionally backend-focused: authentication, ownership checks, daily check-ins, archived habits, and streak stats.

## Stack

- NestJS
- TypeScript strict mode
- PostgreSQL
- Sequelize v6 + sequelize-typescript
- Passport JWT auth
- class-validator DTO validation
- Swagger / OpenAPI
- Jest for the streak utility tests

## Local setup

### 1. Prerequisites

- Node.js 20+
- npm 10+
- PostgreSQL 14+

### 2. Create the database

```bash
createdb habit_tracker_dev
```

You can also create the database from TablePlus, DBeaver, pgAdmin, or `psql`.

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment

```bash
cp .env.example .env
```

Update the database variables if your local PostgreSQL user, password, host, or port are different.

### 5. Seed sample data

```bash
npm run seed
```

The seed creates two users, several habits, and check-ins that show an active streak, a broken streak, and an archived habit.

Sample login:

```txt
email: demo@example.com
password: Password123!
```

### 6. Start the API

```bash
npm run start:dev
```

API base URL:

```txt
http://localhost:3000/api
```

Swagger docs:

```txt
http://localhost:3000/api/docs
```

## Environment variables

| Variable | Description | Example |
| --- | --- | --- |
| `NODE_ENV` | Runtime environment | `development` |
| `PORT` | HTTP server port | `3000` |
| `DB_HOST` | PostgreSQL host | `localhost` |
| `DB_PORT` | PostgreSQL port | `5432` |
| `DB_USERNAME` | PostgreSQL user | `postgres` |
| `DB_PASSWORD` | PostgreSQL password | `postgres` |
| `DB_DATABASE` | PostgreSQL database name | `habit_tracker_dev` |
| `DB_SYNC` | Enables Sequelize schema sync for local development | `true` |
| `JWT_SECRET` | JWT signing secret | `replace-with-a-long-random-secret` |
| `JWT_EXPIRES_IN` | JWT lifetime | `1d` |
| `BCRYPT_SALT_ROUNDS` | Password hashing cost | `12` |

## API summary

All routes except registration and login require a bearer token.

### Auth

```http
POST /api/auth/register
POST /api/auth/login
```

### Habits

```http
POST /api/habits
GET /api/habits
GET /api/habits?includeArchived=true
PATCH /api/habits/:habitId/archive
```

### Check-ins

```http
POST /api/habits/:habitId/check-ins
GET /api/habits/:habitId/check-ins
```

### Stats

```http
GET /api/stats/habits
GET /api/stats/habits/:habitId
```

## Data model

### User

Owns habits and stores a bcrypt password hash.

Main fields:

- `id`
- `email` - unique
- `name`
- `passwordHash`

### Habit

A habit belongs to one user. Archived habits are kept for history but cannot receive new check-ins.

Main fields:

- `id`
- `userId`
- `name`
- `description`
- `archivedAt`

### CheckIn

A single daily check-in for a habit.

Main fields:

- `id`
- `habitId`
- `date` - `DATEONLY`, returned as `YYYY-MM-DD`
- `note`

Important indexes:

- `users.email` unique index
- `habits.user_id` for ownership lookups
- `habits.user_id + habits.archived_at` for habit lists
- `check_ins.habit_id + check_ins.date` unique index for one check-in per day

## Business rules covered

- A user can only list, archive, check in, or view stats for habits they own.
- A user receives `404` when trying to access a habit they do not own.
- Archived habits cannot receive new check-ins.
- Only one check-in is allowed per habit per UTC calendar day.
- Current streak counts consecutive check-ins ending today.
- If today is missing, current streak is `0`.
- Longest streak is calculated from the full check-in history.

## Design notes

### UTC date handling

I store check-ins by UTC `YYYY-MM-DD` values. That keeps the assignment deterministic across local machines and deployment environments. In a production habit app, I would add a user timezone and calculate the habit's local day before writing the canonical date.

### Duplicate check-ins

The service does not rely only on a pre-check before insert. The unique database index is the final guard, which matters when two requests arrive at nearly the same time. The service catches that database error and returns `409 Conflict`.

### Sequelize sync

`DB_SYNC=true` is used to make local review quick. I would switch this to migrations before shipping a real system.

### AI workflow files

The assignment asks to include AI configuration or guidance files. I included `CLAUDE.md` and `.cursorrules` to show the guardrails I used while preparing the project.

## Tests

Run unit tests:

```bash
npm test
```

The included tests cover empty history, current streaks, missing today, duplicate dates, and longest streaks across gaps.

## Helpful files

- `docs/api.http` - example requests for manual testing.
- `REVIEW_NOTES.md` - short explanation of implementation choices.
- `SUBMISSION.md` - quick GitHub submission checklist.

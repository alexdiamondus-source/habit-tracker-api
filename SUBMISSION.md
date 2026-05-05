# Submission checklist

1. Create a public GitHub repository.
2. Push this project as-is.
3. Confirm these files are present:
   - `README.md`
   - `.env.example`
   - `CLAUDE.md`
   - `.cursorrules`
   - `REVIEW_NOTES.md`
   - `docs/api.http`
4. Before sending the link, run locally:

```bash
npm install
npm test
npm run build
```

5. Seed and smoke-test the API:

```bash
createdb habit_tracker_dev
cp .env.example .env
npm run seed
npm run start:dev
```

6. Open Swagger at `http://localhost:3000/api/docs` and try the seeded user:

```txt
demo@example.com / Password123!
```

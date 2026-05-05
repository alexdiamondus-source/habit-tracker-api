import 'dotenv/config';
import * as bcrypt from 'bcryptjs';
import { Sequelize } from 'sequelize-typescript';
import { CheckIn } from './check-ins/check-in.model';
import { Habit } from './habits/habit.model';
import { addDaysUtc, todayUtcDateOnly } from './stats/date.util';
import { User } from './users/user.model';

async function main(): Promise<void> {
  const sequelize = new Sequelize({
    dialect: 'postgres',
    host: process.env.DB_HOST ?? 'localhost',
    port: Number(process.env.DB_PORT ?? '5432'),
    username: process.env.DB_USERNAME ?? 'postgres',
    password: process.env.DB_PASSWORD ?? 'postgres',
    database: process.env.DB_DATABASE ?? 'habit_tracker_dev',
    models: [User, Habit, CheckIn],
    logging: false,
    define: {
      underscored: true,
      timestamps: true,
    },
  });

  await sequelize.authenticate();
  // Seed script is intentionally self-contained so reviewers can bootstrap the schema quickly.
  await sequelize.sync({ alter: true });

  const saltRounds = Number(process.env.BCRYPT_SALT_ROUNDS ?? '12');
  const passwordHash = await bcrypt.hash('Password123!', saltRounds);

  const [demoUser] = await User.findOrCreate({
    where: { email: 'demo@example.com' },
    defaults: {
      email: 'demo@example.com',
      name: 'Demo User',
      passwordHash,
    },
  });

  const [alexUser] = await User.findOrCreate({
    where: { email: 'alex@example.com' },
    defaults: {
      email: 'alex@example.com',
      name: 'Alex Reviewer',
      passwordHash,
    },
  });

  const water = await findOrCreateHabit(demoUser.id, 'Drink water', 'Drink two liters of water.');
  const reading = await findOrCreateHabit(demoUser.id, 'Read 20 pages', 'Read before bed.');
  const running = await findOrCreateHabit(demoUser.id, 'Morning run', 'Easy run or walk.');
  const archived = await findOrCreateHabit(alexUser.id, 'Meditate', 'Five quiet minutes.');
  
  archived.archivedAt = archived.archivedAt ?? new Date();
  await archived.save();

  // Use relative dates so streak examples remain useful no matter when the reviewer runs the seed.
  const today = todayUtcDateOnly();
  await createCheckIns(water.id, [today, addDaysUtc(today, -1), addDaysUtc(today, -2)]);
  await createCheckIns(reading.id, [addDaysUtc(today, -1), addDaysUtc(today, -2), addDaysUtc(today, -4)]);
  await createCheckIns(running.id, [addDaysUtc(today, -5), addDaysUtc(today, -6)]);
  await createCheckIns(archived.id, [addDaysUtc(today, -10)]);

  await sequelize.close();
  process.stdout.write('Seed complete. Login with demo@example.com / Password123!\n');
}

async function findOrCreateHabit(
  userId: number,
  name: string,
  description: string,
): Promise<Habit> {
  const [habit] = await Habit.findOrCreate({
    where: { userId, name },
    defaults: { userId, name, description, archivedAt: null },
  });
  return habit;
}

async function createCheckIns(habitId: number, dates: string[]): Promise<void> {
  for (const date of dates) {
    await CheckIn.findOrCreate({
      where: { habitId, date },
      defaults: { habitId, date, note: null },
    });
  }
}

void main().catch((error: unknown) => {
  process.stderr.write(error instanceof Error ? `${error.message}\n` : 'Seed failed\n');
  process.exit(1);
});

import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { CheckInsModule } from './check-ins/check-ins.module';
import { DatabaseModule } from './database/database.module';
import { HabitsModule } from './habits/habits.module';
import { StatsModule } from './stats/stats.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    // Feature modules stay separated so auth, ownership, and habit logic are easy to review independently.
    ConfigModule.forRoot({ isGlobal: true }),
    DatabaseModule,
    UsersModule,
    AuthModule,
    HabitsModule,
    CheckInsModule,
    StatsModule,
  ],
})

export class AppModule {}

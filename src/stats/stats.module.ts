import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { CheckIn } from '../check-ins/check-in.model';
import { HabitsModule } from '../habits/habits.module';
import { Habit } from '../habits/habit.model';
import { StatsController } from './stats.controller';
import { StatsService } from './stats.service';

@Module({
  // Stats reads both Habit and CheckIn models but leaves habit ownership rules in HabitsService.
  imports: [SequelizeModule.forFeature([Habit, CheckIn]), HabitsModule],
  controllers: [StatsController],
  providers: [StatsService],
})

export class StatsModule {}

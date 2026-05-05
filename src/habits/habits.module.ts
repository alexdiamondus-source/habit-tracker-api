import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Habit } from './habit.model';
import { HabitsController } from './habits.controller';
import { HabitsService } from './habits.service';

@Module({
  // Exporting the service lets check-ins and stats reuse the same ownership lookup.
  imports: [SequelizeModule.forFeature([Habit])],
  controllers: [HabitsController],
  providers: [HabitsService],
  exports: [HabitsService],
})

export class HabitsModule {}

import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { HabitsModule } from '../habits/habits.module';
import { CheckIn } from './check-in.model';
import { CheckInsController } from './check-ins.controller';
import { CheckInsService } from './check-ins.service';

@Module({
  // HabitsModule is imported so every check-in operation can verify resource ownership first.
  imports: [SequelizeModule.forFeature([CheckIn]), HabitsModule],
  controllers: [CheckInsController],
  providers: [CheckInsService],
  exports: [CheckInsService],
})

export class CheckInsModule {}

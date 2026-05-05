import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { UniqueConstraintError } from 'sequelize';
import { cleanOptionalText } from '../common/utils/text.util';
import { HabitsService } from '../habits/habits.service';
import { todayUtcDateOnly } from '../stats/date.util';
import { CheckIn } from './check-in.model';
import { CreateCheckInDto } from './dto/create-check-in.dto';
import { CheckInResponse } from './types/check-in-response.type';

@Injectable()
export class CheckInsService {
  constructor(
    @InjectModel(CheckIn) private readonly checkInModel: typeof CheckIn,
    private readonly habitsService: HabitsService,
  ) {}

  async checkInToday(
    userId: number,
    habitId: number,
    dto: CreateCheckInDto,
  ): Promise<CheckInResponse> {
    const habit = await this.habitsService.findOwnedHabit(userId, habitId);

    if (habit.archivedAt) {
      throw new ConflictException('Archived habits cannot receive new check-ins');
    }

    const today = todayUtcDateOnly();

    try {
      const checkIn = await this.checkInModel.create({
        habitId,
        date: today,
        note: cleanOptionalText(dto.note),
      });

      return this.toResponse(checkIn);
    } catch (error: unknown) {
      // The unique index is the final source of truth. It also protects the rule
      // when two requests hit the API at almost the same time.
      if (error instanceof UniqueConstraintError) {
        throw new ConflictException('Habit already has a check-in for today');
      }

      throw error;
    }
  }

  async history(userId: number, habitId: number): Promise<CheckInResponse[]> {
    await this.habitsService.findOwnedHabit(userId, habitId);

    const checkIns = await this.checkInModel.findAll({
      where: { habitId },
      order: [['date', 'DESC']],
    });

    return checkIns.map((checkIn) => this.toResponse(checkIn));
  }

  toResponse(checkIn: CheckIn): CheckInResponse {
    return {
      id: checkIn.id,
      habitId: checkIn.habitId,
      date: checkIn.date,
      note: checkIn.note,
      createdAt: checkIn.createdAt.toISOString(),
    };
  }
}

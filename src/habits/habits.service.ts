import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import { cleanOptionalText, cleanRequiredText } from '../common/utils/text.util';
import { CreateHabitDto } from './dto/create-habit.dto';
import { Habit } from './habit.model';
import { HabitResponse } from './types/habit-response.type';

@Injectable()
export class HabitsService {
  constructor(@InjectModel(Habit) private readonly habitModel: typeof Habit) {}

  async create(userId: number, dto: CreateHabitDto): Promise<HabitResponse> {
    const habit = await this.habitModel.create({
      userId,
      name: cleanRequiredText(dto.name),
      description: cleanOptionalText(dto.description),
      archivedAt: null,
    });

    return this.toResponse(habit);
  }

  async list(userId: number, includeArchived: boolean): Promise<HabitResponse[]> {
    const habits = await this.habitModel.findAll({
      where: {
        userId,
        ...(includeArchived ? {} : { archivedAt: { [Op.is]: null } }),
      },
      order: [
        ['archivedAt', 'ASC NULLS FIRST'],
        ['createdAt', 'DESC'],
      ],
    });

    return habits.map((habit) => this.toResponse(habit));
  }

  async archive(userId: number, habitId: number): Promise<HabitResponse> {
    const habit = await this.findOwnedHabit(userId, habitId);

    // Archive is intentionally idempotent. Hitting the endpoint twice should not
    // turn a harmless client retry into a 409.
    if (!habit.archivedAt) {
      habit.archivedAt = new Date();
      await habit.save();
    }

    return this.toResponse(habit);
  }

  async findOwnedHabit(userId: number, habitId: number): Promise<Habit> {
    const habit = await this.habitModel.findOne({ where: { id: habitId, userId } });

    if (!habit) {
      // Returning 404 here avoids revealing whether another user owns this id.
      throw new NotFoundException('Habit not found');
    }

    return habit;
  }

  toResponse(habit: Habit): HabitResponse {
    return {
      id: habit.id,
      name: habit.name,
      description: habit.description,
      archivedAt: habit.archivedAt?.toISOString() ?? null,
      createdAt: habit.createdAt.toISOString(),
      updatedAt: habit.updatedAt.toISOString(),
    };
  }
}

import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import { CheckIn } from '../check-ins/check-in.model';
import { Habit } from '../habits/habit.model';
import { HabitsService } from '../habits/habits.service';
import { calculateStreakMetrics } from './streak.util';
import { HabitStatsResponse } from './types/habit-stats-response.type';

@Injectable()
export class StatsService {
  constructor(
    @InjectModel(Habit) private readonly habitModel: typeof Habit,
    @InjectModel(CheckIn) private readonly checkInModel: typeof CheckIn,
    private readonly habitsService: HabitsService,
  ) {}

  async getStatsForAllHabits(userId: number): Promise<HabitStatsResponse[]> {
    const habits = await this.habitModel.findAll({
      where: { userId },
      order: [['createdAt', 'DESC']],
    });

    if (habits.length === 0) {
      return [];
    }

    const habitIds = habits.map((habit) => habit.id);
    const checkIns = await this.checkInModel.findAll({
      where: { habitId: { [Op.in]: habitIds } },
      attributes: ['habitId', 'date'],
      order: [['date', 'ASC']],
    });

    // Group check-ins in memory after one query instead of running one query per habit.
    const datesByHabitId = new Map<number, string[]>();

    for (const checkIn of checkIns) {
      const dates = datesByHabitId.get(checkIn.habitId) ?? [];
      dates.push(checkIn.date);
      datesByHabitId.set(checkIn.habitId, dates);
    }

    return habits.map((habit) =>
      this.buildStatsResponse(habit, datesByHabitId.get(habit.id) ?? []),
    );
  }

  async getStatsForHabit(userId: number, habitId: number): Promise<HabitStatsResponse> {
    const habit = await this.habitsService.findOwnedHabit(userId, habitId);
    const checkIns = await this.checkInModel.findAll({
      where: { habitId },
      attributes: ['date'],
      order: [['date', 'ASC']],
    });

    return this.buildStatsResponse(
      habit,
      checkIns.map((checkIn) => checkIn.date),
    );
  }

  private buildStatsResponse(habit: Habit, dates: string[]): HabitStatsResponse {
    const metrics = calculateStreakMetrics(dates);

    return {
      habitId: habit.id,
      name: habit.name,
      archived: Boolean(habit.archivedAt),
      ...metrics,
    };
  }
}

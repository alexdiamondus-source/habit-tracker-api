import { 
  Controller,
  Get,
  Param,
  UseGuards 
} from '@nestjs/common';

import { 
  ApiBearerAuth,
  ApiOkResponse, 
  ApiTags 
} from '@nestjs/swagger';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { ParsePositiveIntPipe } from '../common/pipes/parse-positive-int.pipe';
import { RequestUser } from '../common/types/request-user.type';
import { StatsService } from './stats.service';
import { HabitStatsResponse } from './types/habit-stats-response.type';

@ApiTags('stats')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('stats')
// Stats routes still go through ownership checks before reading check-in history.
export class StatsController {
  constructor(private readonly statsService: StatsService) {}

  @Get('habits')
  @ApiOkResponse({ description: 'Returns streak and check-in stats for each owned habit.' })
  getAllHabitStats(@CurrentUser() user: RequestUser): Promise<HabitStatsResponse[]> {
    return this.statsService.getStatsForAllHabits(user.id);
  }

  @Get('habits/:habitId')
  @ApiOkResponse({ description: 'Returns streak and check-in stats for one owned habit.' })
  getHabitStats(
    @CurrentUser() user: RequestUser,
    @Param('habitId', ParsePositiveIntPipe) habitId: number,
  ): Promise<HabitStatsResponse> {
    return this.statsService.getStatsForHabit(user.id, habitId);
  }
}

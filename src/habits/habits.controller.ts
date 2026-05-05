import { 
  Body, 
  Controller, 
  Get, 
  Param, 
  Patch, 
  Post, 
  Query, 
  UseGuards 
} from '@nestjs/common';

import { 
  ApiBearerAuth, 
  ApiCreatedResponse, 
  ApiOkResponse, 
  ApiTags 
} from '@nestjs/swagger';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { ParsePositiveIntPipe } from '../common/pipes/parse-positive-int.pipe';
import { RequestUser } from '../common/types/request-user.type';
import { CreateHabitDto } from './dto/create-habit.dto';
import { ListHabitsQueryDto } from './dto/list-habits-query.dto';
import { HabitsService } from './habits.service';
import { HabitResponse } from './types/habit-response.type';

@ApiTags('habits')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('habits')
// All habit routes are user-scoped through CurrentUser instead of accepting a user id from the client.
export class HabitsController {
  constructor(private readonly habitsService: HabitsService) {}

  @Post()
  @ApiCreatedResponse({ description: 'Creates a habit owned by the authenticated user.' })
  create(@CurrentUser() user: RequestUser, @Body() dto: CreateHabitDto): Promise<HabitResponse> {
    return this.habitsService.create(user.id, dto);
  }

  @Get()
  @ApiOkResponse({ description: 'Lists habits owned by the authenticated user.' })
  list(
    @CurrentUser() user: RequestUser,
    @Query() query: ListHabitsQueryDto,
  ): Promise<HabitResponse[]> {
    return this.habitsService.list(user.id, query.includeArchived ?? true);
  }

  @Patch(':habitId/archive')
  @ApiOkResponse({ description: 'Archives one of the authenticated user\'s habits.' })
  archive(
    @CurrentUser() user: RequestUser,
    @Param('habitId', ParsePositiveIntPipe) habitId: number,
  ): Promise<HabitResponse> {
    return this.habitsService.archive(user.id, habitId);
  }
}

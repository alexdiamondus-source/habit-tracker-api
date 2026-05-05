import {
  Body,
  Controller,
  Get,
  Param,
  Post,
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
import { CheckInsService } from './check-ins.service';
import { CreateCheckInDto } from './dto/create-check-in.dto';
import { CheckInResponse } from './types/check-in-response.type';

@ApiTags('check-ins')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('habits/:habitId/check-ins')
// Check-ins are nested under habits so ownership can be checked from the parent resource.
export class CheckInsController {
  constructor(private readonly checkInsService: CheckInsService) {}

  @Post()
  @ApiCreatedResponse({ description: 'Checks in for one of the authenticated user\'s habits today.' })
  checkInToday(
    @CurrentUser() user: RequestUser,
    @Param('habitId', ParsePositiveIntPipe) habitId: number,
    @Body() dto: CreateCheckInDto,
  ): Promise<CheckInResponse> {
    return this.checkInsService.checkInToday(user.id, habitId, dto);
  }

  @Get()
  @ApiOkResponse({ description: 'Returns check-in history for one of the authenticated user\'s habits.' })
  history(
    @CurrentUser() user: RequestUser,
    @Param('habitId', ParsePositiveIntPipe) habitId: number,
  ): Promise<CheckInResponse[]> {
    return this.checkInsService.history(user.id, habitId);
  }
}

import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsOptional,
  IsString,
  MaxLength
} from 'class-validator';

export class CreateCheckInDto {
  // Notes are optional and short; the check-in date is controlled by the server.
  @ApiPropertyOptional({ example: 'Completed before breakfast.' })
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsOptional()
  @IsString()
  @MaxLength(500)
  note?: string;
}

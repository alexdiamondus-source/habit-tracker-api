import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';

import {
  IsOptional,
  IsString,
  MaxLength,
  MinLength
} from 'class-validator';

export class CreateHabitDto {
  // Validation stays at the boundary; services can assume these fields are already shaped correctly.
  @ApiProperty({ example: 'Drink water' })
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  name!: string;

  @ApiPropertyOptional({ example: 'Drink at least two liters of water.' })
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsOptional()
  @IsString()
  @MaxLength(500)
  description?: string;
}

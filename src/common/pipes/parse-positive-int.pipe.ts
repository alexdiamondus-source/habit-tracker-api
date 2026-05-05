import {
  BadRequestException,
  Injectable,
  PipeTransform
} from '@nestjs/common';

@Injectable()
// Route ids are database identifiers, so zero, negatives, decimals, and text are rejected early.
export class ParsePositiveIntPipe implements PipeTransform<string, number> {
  transform(value: string): number {
    const parsed = Number(value);

    if (!Number.isInteger(parsed) || parsed <= 0) {
      throw new BadRequestException('Route parameter must be a positive integer');
    }

    return parsed;
  }
}

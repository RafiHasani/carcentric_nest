// cars/dto/filter-car.dto.ts
import { IsOptional, IsNumber, Min, IsPositive } from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class PaginationDto {
  @IsOptional()
  @Transform(({ value }) => value ?? 1)
  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  limit: number = 20;

  @IsOptional()
  @Transform(({ value }) => value ?? 1)
  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  page: number = 1;
}

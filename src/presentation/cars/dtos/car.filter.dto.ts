// cars/dto/filter-car.dto.ts
import {
  IsOptional,
  IsString,
  IsNumber,
  IsBoolean,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';
import { PaginationDto } from './car.pagination.dto';
import type { SortOrder } from '@elastic/elasticsearch/lib/api/types';

export class FilterCarDto extends PaginationDto {
  @IsOptional()
  @IsString()
  brand?: string;

  @IsOptional()
  @IsString()
  model?: string;

  @IsOptional()
  @Type(() => Number) // Ensures the string from URL is converted to a number
  @IsNumber()
  @Min(0)
  maxPrice?: number;

  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  isAvailable?: boolean;

  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  sort?: SortOrder;
}

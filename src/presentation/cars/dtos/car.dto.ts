import { double } from '@elastic/elasticsearch/lib/api/types';
import {
  IsString,
  IsNumber,
  IsOptional,
  IsArray,
  IsNotEmpty,
  IsBoolean,
  Length,
  Max,
  Min,
  IsObject,
} from 'class-validator';
import type { Cordinate } from 'src/core/common/types/address.type';

export class CreateCarDto {
  @IsString()
  @Length(2, 100)
  title: string;

  @IsString()
  @Length(2, 50)
  brand: string;

  @IsString()
  @Length(1, 50)
  model: string;

  @IsNumber()
  @Min(1980)
  @Max(new Date().getFullYear())
  year: number;

  @IsNumber()
  @Min(1)
  @Max(10000)
  pricePerDay: number;

  @IsOptional()
  @IsObject()
  address?: {
    addressLine1: string;
    addressLine2?: string;
    city: string;
    cordinate: { lat: double; lng: double };
  };

  @IsBoolean()
  isAvailable?: boolean;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  images?: string[];
}

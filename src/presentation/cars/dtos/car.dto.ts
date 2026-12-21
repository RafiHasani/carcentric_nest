import { double } from '@elastic/elasticsearch/lib/api/types';
import {
  IsString,
  IsNumber,
  IsOptional,
  IsArray,
  IsBoolean,
  Length,
  Max,
  Min,
  IsObject,
  IsEnum,
} from 'class-validator';
import { CarType } from 'src/core/common/enums/cartype.enum';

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

  @IsEnum(CarType)
  carType: CarType;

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

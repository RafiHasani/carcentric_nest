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
} from 'class-validator';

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

  @IsString()
  @Length(2, 100)
  location: string;

  @IsOptional()
  @IsBoolean()
  isAvailable?: boolean;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  images?: string[];
}

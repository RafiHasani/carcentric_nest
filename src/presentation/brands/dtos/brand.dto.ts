// src/common/dto/create-brand.dto.ts
import { IsBoolean, IsString, Length, MinLength } from 'class-validator';

export class CreateBrandDto {
  @IsString()
  @IsString()
  @Length(2, 50)
  name: string;

  @IsString()
  logoUrl?: string;

  @IsBoolean()
  isActive: boolean;
}

// src/common/dto/update-brand.dto.ts
import { PartialType } from '@nestjs/mapped-types';

export class UpdateBrandDto extends PartialType(CreateBrandDto) {}

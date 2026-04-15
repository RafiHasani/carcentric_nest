import { PartialType } from '@nestjs/mapped-types';
import { SignUpDto } from '../../auth/dtos/signup_dto';
import { IsOptional, IsString, MaxLength } from 'class-validator';
export class UpdateUserDto {
  @IsOptional()
  @IsString()
  @MaxLength(50)
  name?: string;

  @IsOptional()
  @IsString()
  avatar?: string;

  @IsOptional()
  address?: {
    addressLine1: string;
    addressLine2?: string;
    city: string;
  };

  @IsOptional()
  @IsString()
  phone?: string;
}

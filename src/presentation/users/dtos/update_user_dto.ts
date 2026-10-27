import { IsOptional, IsString, MaxLength, MinLength } from 'class-validator';
export class UpdateUserDto {
  @IsString()
  name: string;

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

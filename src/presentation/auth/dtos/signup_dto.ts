import {
  IsString,
  Length,
  IsEnum,
  IsOptional,
  IsObject,
  IsNotEmpty,
  IsEmail,
} from 'class-validator';
import { Role } from 'src/core/common/enums/user.roles.enum';

export class SignUpDto {
  @IsString()
  @Length(2, 50)
  name: string;

  @Length(3, 25)
  @IsNotEmpty()
  @IsString()
  @IsEmail()
  username: string;

  @IsString()
  @Length(6, 25)
  password: string;

  @IsEnum(Role)
  role: Role;

  @IsOptional()
  @IsString()
  avatar?: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsObject()
  address?: {
    addressLine1: string;
    addressLine2?: string;
    city: string;
  };
}

import { PartialType } from '@nestjs/mapped-types';
import { SignUpDto } from './signup_dto';
export class UpdateUserDto extends PartialType(SignUpDto) {}

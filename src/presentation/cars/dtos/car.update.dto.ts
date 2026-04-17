import { PartialType } from '@nestjs/mapped-types';
import { CreateCarDto } from './car.dto';

export class UpdateCarDto extends PartialType(CreateCarDto) {}

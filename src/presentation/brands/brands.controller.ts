import { BrandsService } from './brands.service';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { CreateBrandDto } from './dtos/brand.dto';
import { IsAdmin } from 'src/core/decorators/admin.decorator';
import { Public } from 'src/core/decorators/public.decorator';

@Controller('brands')
export class BrandsController {
  constructor(private readonly service: BrandsService) {}
  @Post()
  @IsAdmin()
  async createBrand(@Body() dto: CreateBrandDto) {
    return this.service.create(dto);
  }

  @Get()
  @Public()
  async findAllBrand() {
    return this.service.findAll();
  }

  @Delete(':id')
  @IsAdmin()
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}

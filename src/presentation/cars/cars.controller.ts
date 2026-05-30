import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Request,
} from '@nestjs/common';
import { CarsService } from './cars.service';
import { CreateCarDto } from './dtos/car.dto';
import { UpdateCarDto } from './dtos/car.update.dto';
import { FilterCarDto } from './dtos/car.filter.dto';

@Controller('cars')
export class CarsController {
  constructor(private readonly carsService: CarsService) {}

  @Post()
  create(@Request() req, @Body() dto: CreateCarDto) {
    const user = req.user;
    const id = user.id;

    return this.carsService.create(id, dto);
  }

  @Get()
  async getCars(@Query() filterDto: FilterCarDto) {
    return this.carsService.findFilteredCars(filterDto);
  }

  @Get()
  findAll() {
    return this.carsService.findAll();
  }

  @Get('mycars')
  async getMyCars() {
    return this.carsService.myCars();
  }

  @Get('cheap')
  async findCheapCars(@Query() filter: FilterCarDto) {
    this.carsService.searchCheapCars(filter.maxPrice ?? 0);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.carsService.findOne(id);
  }

  @Get(':slug')
  async findBySlug(@Param('slug') slug: string) {
    return this.carsService.findBySlug(slug);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Request() req, @Body() dto: UpdateCarDto) {
    return this.carsService.update(id, req.user.sub, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @Request() req) {
    return this.carsService.remove(id, req.user.sub);
  }
}

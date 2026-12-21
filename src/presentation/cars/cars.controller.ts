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
import { Public } from 'src/core/decorators/public.decorator';
import { PaginationDto } from './dtos/car.pagination.dto';
import { UploadFilesDto } from '../storage-bucket/dtos/upload_file_dto';

@Controller('cars')
export class CarsController {
  constructor(private readonly carsService: CarsService) {}

  @Post('add')
  create(@Request() req, @Body() dto: CreateCarDto) {
    const user = req.user;
    const id = user.id;

    return this.carsService.create(id, dto);
  }

  @Post('getuploadurl')
  getImageUrl(@Request() req, @Body() dto: UploadFilesDto) {
    console.log(req);
    const user = req.user;
    const id = user.id;

    return this.carsService.getCarUploadUrlImages(id, dto);
  }

  @Public()
  @Get()
  async getCars(@Query() paginate: PaginationDto) {
    return this.carsService.getCarsPaginated(paginate);
  }

  @Public()
  @Get('search')
  async searchCars(@Query() filterDto: FilterCarDto) {
    return this.carsService.findFilteredCars(filterDto);
  }

  @Get('mycars')
  async getMyCars(@Request() req) {
    const user = req.user;
    const id = user.id;
    return this.carsService.myCars(id);
  }

  @Public()
  @Get('cheap')
  async findCheapCars(@Query() filter: FilterCarDto) {
    this.carsService.searchCheapCars(filter.maxPrice ?? 0);
  }

  @Public()
  @Get('recent')
  async findRecentlyAddedCars(@Query() filter: FilterCarDto) {
    return this.carsService.getCarsRecentlyAdded(filter);
  }

  @Public()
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
    return this.carsService.update(id, req.user.id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @Request() req) {
    return this.carsService.remove(id, req.user.sub);
  }
}

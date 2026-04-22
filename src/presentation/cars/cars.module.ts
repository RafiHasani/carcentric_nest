import { Module } from '@nestjs/common';
import { CarsService } from './cars.service';
import { CarsController } from './cars.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CarEntity } from 'src/domain/entities/car.entity';
import { CarSubscriber } from './car.subscriber.event.elk';
import { SearchService } from '../search/search.service';
import { SearchModule } from '../search/search.module';

@Module({
  imports: [SearchModule, TypeOrmModule.forFeature([CarEntity])],
  providers: [CarsService, CarSubscriber],
  controllers: [CarsController],
})
export class CarsModule {}

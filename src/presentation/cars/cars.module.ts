import { Module } from '@nestjs/common';
import { CarsService } from './cars.service';
import { CarsController } from './cars.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CarEntity } from 'src/domain/entities/car.entity';
import { CarSubscriber } from './car.subscriber.event.elk';
import { SearchModule } from '../search/search.module';
import { StorageBucketModule } from '../storage-bucket/storage-bucket.module';
import { StorageBucketService } from '../storage-bucket/storage-bucket.service';

@Module({
  imports: [
    SearchModule,
    TypeOrmModule.forFeature([CarEntity]),
    StorageBucketModule,
  ],
  providers: [CarsService, CarSubscriber, StorageBucketService],
  controllers: [CarsController],
})
export class CarsModule {}

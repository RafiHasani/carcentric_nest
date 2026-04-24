import {
  EntitySubscriberInterface,
  EventSubscriber,
  InsertEvent,
  UpdateEvent,
  RemoveEvent,
  DataSource, // 1. Import DataSource
} from 'typeorm';
import { Injectable } from '@nestjs/common'; // 2. Add Injectable
import { ElasticsearchService } from '@nestjs/elasticsearch';
import { CarEntity } from 'src/domain/entities/car.entity';

@Injectable() // 3. Ensure it's a NestJS provider
@EventSubscriber()
export class CarSubscriber implements EntitySubscriberInterface<CarEntity> {
  constructor(
    private readonly dataSource: DataSource, // 4. Inject DataSource
    private readonly elasticsearchService: ElasticsearchService,
  ) {
    // 5. Manually register this instance into TypeORM
    this.dataSource.subscribers.push(this);
  }

  listenTo() {
    return CarEntity;
  }

  // Use async/await to ensure the sync actually finishes or catches errors
  async afterInsert(event: InsertEvent<CarEntity>) {
    await this.syncToElastic(event.entity);
  }

  async afterUpdate(event: UpdateEvent<CarEntity>) {
    // Note: Use 'entity' if 'databaseEntity' is not fully populated yet
    await this.syncToElastic(event.databaseEntity);
  }

  async afterRemove(event: RemoveEvent<CarEntity>) {
    await this.elasticsearchService.delete({
      index: 'cars',
      id: event.entityId.toString(),
    });
  }

  private async syncToElastic(car: CarEntity) {
    try {
      await this.elasticsearchService.index({
        index: 'cars',
        id: car.id.toString(),
        document: {
          title: car.title,
          brand: car.brand,
          model: car.model,
          price: car.pricePerDay,
          slug: car.slug,
          createdAt: car.createdAt,
        },
      });
      console.log(`Synced car ${car.id} to Elasticsearch`);
    } catch (error) {
      console.error('Elasticsearch Sync Error:', error);
    }
  }
}

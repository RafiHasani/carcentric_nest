import {
  EntitySubscriberInterface,
  EventSubscriber,
  InsertEvent,
  UpdateEvent,
  RemoveEvent,
} from 'typeorm';
import { ElasticsearchService } from '@nestjs/elasticsearch';
import { CarEntity } from 'src/domain/entities/car.entity';

@EventSubscriber()
export class CarSubscriber implements EntitySubscriberInterface<CarEntity> {
  constructor(private readonly elasticsearchService: ElasticsearchService) {}

  listenTo() {
    return CarEntity;
  }

  // Sync after a new car is created
  afterInsert(event: InsertEvent<CarEntity>) {
    this.syncToElastic(event.entity);
  }

  // Sync after a car is updated
  afterUpdate(event: UpdateEvent<CarEntity>) {
    this.syncToElastic(event.databaseEntity);
  }

  // Remove from Elastic if deleted in SQL
  async afterRemove(event: RemoveEvent<CarEntity>) {
    await this.elasticsearchService.delete({
      index: 'cars',
      id: event.entityId.toString(),
    });
  }

  private async syncToElastic(car: CarEntity) {
    await this.elasticsearchService.index({
      index: 'cars',
      id: car.id.toString(),
      document: {
        brand: car.brand,
        model: car.model,
        price: car.pricePerDay,
        slug: car.slug, // Include the slug we generated!
        // likes: 0,
        createdAt: car.createdAt,
      },
    });
  }
}

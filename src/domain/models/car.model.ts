import { Address } from 'src/core/common/types/address.type';
import { CarEntity } from '../entities/car.entity';

export class CarModel {
  id: string;
  brand: string;
  model: string;
  pricePerDay: number;
  isAvailable: boolean;
  address?: Address;
  image?: string[];
  ownerId: string;
  createdAt: Date;

  constructor(partial: Partial<CarModel>) {
    Object.assign(this, partial);
  }

  static fromEntity(car: CarEntity): CarModel {
    return new CarModel({
      id: car.id,
      brand: car.brand,
      model: car.model,
      pricePerDay: Number(car.pricePerDay),
      address: car.address,
      isAvailable: car.isAvailable,
      image: car.images,
      ownerId: car.owner?.id,
      createdAt: car.createdAt,
    });
  }

  static fromEntities(cars: CarEntity[]): CarModel[] {
    return cars.map(this.fromEntity);
  }
}

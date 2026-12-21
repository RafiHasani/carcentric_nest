import { Address } from 'src/core/common/types/address.type';
import { CarEntity } from '../entities/car.entity';
import { CarType } from 'src/core/common/enums/cartype.enum';

export class CarModel {
  id: string;
  title: string;
  brand: string;
  model: string;
  year: number;
  pricePerDay: number;
  type: CarType;
  address?: Address;
  isAvailable: boolean;
  images: string[];
  ownerId: string;
  slug: string;
  createdAt: Date;

  constructor(partial: Partial<CarModel>) {
    Object.assign(this, partial);
  }

  static fromEntity(car: CarEntity): CarModel {
    return new CarModel({
      id: car.id,
      title: car.title,
      brand: car.brand,
      model: car.model,
      year: car.year,
      pricePerDay: Number(car.pricePerDay),
      type: car.type,
      address: car.address,
      isAvailable: car.isAvailable,
      images: car.images,
      ownerId: car.owner?.id ?? car.ownerId,
      slug: car.slug,
      createdAt: car.createdAt,
    });
  }

  static fromEntities(cars: CarEntity[]): CarModel[] {
    return cars.map((car) => CarModel.fromEntity(car));
  }
}

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CarEntity } from 'src/domain/entities/car.entity';
import { Repository } from 'typeorm';
import { CreateCarDto } from './dtos/car.dto';
import { UpdateCarDto } from './dtos/car.update.dto';
import { CarModel } from 'src/domain/models/car.model';

@Injectable()
export class CarsService {
  constructor(
    @InjectRepository(CarEntity)
    private carRepo: Repository<CarEntity>,
  ) {}

  async create(ownerId: string, dto: CreateCarDto) {
    const car = this.carRepo.create({
      ...dto,
      owner: { id: ownerId },
    });

    const saved = await this.carRepo.save(car);

    return CarModel.fromEntity(saved);
  }

  async findAll() {
    const cars = await this.carRepo.find({
      relations: ['owner'],
    });

    return CarModel.fromEntities(cars);
  }

  async findOne(id: string) {
    const car = await this.carRepo.findOne({
      where: { id },
      relations: ['owner'],
    });

    if (!car) throw new Error('Car not found');

    return CarModel.fromEntity(car);
  }

  async update(id: string, userId: string, dto: UpdateCarDto) {
    const car = await this.carRepo.findOne({
      where: { id },
      relations: ['owner'],
    });

    if (!car) throw new Error('Car not found');

    // 🔐 Only owner can update
    if (car.owner.id !== userId) {
      throw new Error('Forbidden');
    }

    this.carRepo.merge(car, dto);

    const updated = await this.carRepo.save(car);

    return CarModel.fromEntity(updated);
  }

  async remove(id: string, userId: string) {
    const car = await this.carRepo.findOne({
      where: { id },
      relations: ['owner'],
    });

    if (!car) throw new Error('Car not found');

    if (car.owner.id !== userId) {
      throw new Error('Forbidden');
    }

    await this.carRepo.remove(car);

    return { message: 'Car deleted successfully' };
  }
}

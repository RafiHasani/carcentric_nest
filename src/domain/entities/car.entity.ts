import { IsNumber, IsOptional, MaxLength } from 'class-validator';
// cars/entities/car.entity.ts
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  OneToMany,
  CreateDateColumn,
} from 'typeorm';
import { UserEntity } from './user.entity';
import { BookingEntity } from './booking.entity';
import { IsNotEmpty, IsString } from 'class-validator';
import type { Address } from 'src/core/common/types/address.type';

@Entity('cars')
export class CarEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @IsNotEmpty()
  @IsString()
  @Column({ length: 50 })
  title: string;

  @Column({ length: 100 })
  @IsString()
  brand: string;

  @Column()
  model: string;

  @Column()
  @IsString()
  year: number;

  @Column('float')
  @IsNumber()
  pricePerDay: number;

  @Column({ type: 'json', nullable: true })
  address?: Address;

  @Column({ default: true })
  isAvailable: boolean;

  @Column({ type: 'json', nullable: true })
  images: string[];

  @ManyToOne(() => UserEntity, (user) => user.cars, { onDelete: 'CASCADE' })
  owner: UserEntity;

  @OneToMany(() => BookingEntity, (booking) => booking.car)
  bookings: BookingEntity[];

  @CreateDateColumn()
  createdAt: Date;
}

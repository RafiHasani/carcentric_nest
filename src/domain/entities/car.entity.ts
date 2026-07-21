import { IsNumber } from 'class-validator';
// cars/entities/car.entity.ts
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  OneToMany,
  CreateDateColumn,
  BeforeInsert,
  JoinColumn,
  Index,
} from 'typeorm';
import { UserEntity } from './user.entity';
import { BookingEntity } from './booking.entity';
import { IsNotEmpty, IsString } from 'class-validator';
import slugify from 'slugify';
import type { Address } from '@core/common/types/address.type';
import { CarType } from 'src/core/common/enums/cartype.enum';

@Entity('cars')
@Index(['brand', 'createdAt'])
export class CarEntity {
  constructor() {}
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

  @Column({
    type: 'enum',
    enum: CarType,
    default: CarType.SUV,
  })
  type: CarType;

  @Column({ type: 'json', nullable: true })
  address?: Address;

  @Column({ default: false })
  isAvailable: boolean;

  @Column({ type: 'json', nullable: true })
  images: string[];

  @Column({ type: 'uuid' })
  ownerId: string;

  @ManyToOne(() => UserEntity, (user) => user.cars, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'ownerId' })
  owner: UserEntity;

  @OneToMany(() => BookingEntity, (booking) => booking.car)
  bookings: BookingEntity[];

  @CreateDateColumn()
  createdAt: Date;

  @CreateDateColumn()
  updatedAt: Date;

  @Column({ unique: true })
  slug: string;

  @BeforeInsert()
  generateSlug() {
    const now = new Date();

    const day = String(now.getDate()).padStart(2, '0');
    const hour = String(now.getHours()).padStart(2, '0');
    const min = String(now.getMinutes()).padStart(2, '0');
    const sec = String(now.getSeconds()).padStart(2, '0');

    const timeSuffix = `${day}${hour}${min}${sec}`;

    this.slug = slugify(`${this.brand} ${this.model} ${timeSuffix}`, {
      lower: true,
      strict: true,
    });
  }
}

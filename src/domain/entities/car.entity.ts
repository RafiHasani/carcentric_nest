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

@Entity('cars')
export class CarEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column()
  brand: string;

  @Column()
  model: string;

  @Column()
  year: number;

  @Column('float')
  pricePerDay: number;

  @Column()
  location: string;

  @Column({ default: true })
  isAvailable: boolean;

  @Column({ type: 'simple-array', nullable: true })
  images: string[]; // ["url1", "url2"]

  // 🔗 Relations
  @ManyToOne(() => UserEntity, (user) => user.cars, { onDelete: 'CASCADE' })
  owner: UserEntity;

  @OneToMany(() => BookingEntity, (booking) => booking.car)
  bookings: BookingEntity[];

  @CreateDateColumn()
  createdAt: Date;
}

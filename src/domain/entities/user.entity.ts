import { UUID } from 'crypto';
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { CarEntity } from './car.entity';
import { BookingEntity } from './booking.entity';
import type { Address } from 'src/core/common/types/address.type';

export enum Role {
  USER = 'USER',
  PROVIDER = 'PROVIDER',
  ADMIN = 'ADMIN',
}

@Entity('users')
export class UserEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 50 })
  name: string;

  @Column({ nullable: false, length: 25, unique: true })
  username: string;

  @Column({ nullable: false })
  password: string;

  @Column({
    type: 'enum',
    enum: Role,
    default: Role.USER,
  })
  role: Role;

  @Column({ nullable: true })
  avatar?: string;

  @Column({ type: 'json', nullable: true })
  address?: Address;

  @Column({ nullable: true })
  phone?: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  isAdmin(): boolean {
    return this.role === Role.ADMIN;
  }

  isProvider(): boolean {
    return this.role === Role.PROVIDER;
  }

  @OneToMany(() => CarEntity, (car) => car.owner)
  cars: CarEntity[];

  @OneToMany(() => BookingEntity, (booking) => booking.user)
  bookings: BookingEntity[];
}

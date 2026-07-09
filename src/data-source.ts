import { DataSource, DataSourceOptions } from 'typeorm';
import { config } from 'dotenv';
import { CarEntity } from './domain/entities/car.entity';
import { BookingEntity } from './domain/entities/booking.entity';
import { UserEntity } from './domain/entities/user.entity';
import { BrandEntity } from './domain/entities/brands.entity';
config();

export const dataSourceOptions: DataSourceOptions = {
  type: 'postgres',
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '5432', 10),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  entities: [CarEntity, BookingEntity, UserEntity, BrandEntity], // Points to compiled JS files
  migrations: ['src/migrations/**/*.ts'],
  logging: ['query', 'error'],
  synchronize: false,
};
const dataSource = new DataSource(dataSourceOptions); //4
export default dataSource;

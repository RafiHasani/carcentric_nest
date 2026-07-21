import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './presentation/users/users.module';
import { AuthModule } from './presentation/auth/auth.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import configuration from './core/config/db_configuration';
import { TypeOrmModule } from '@nestjs/typeorm';
import jwt_configuration from './core/config/jwt_configuration';
import { APP_GUARD } from '@nestjs/core';
import { CarsModule } from './presentation/cars/cars.module';
import { UserEntity } from './domain/entities/user.entity';
import { CarEntity } from './domain/entities/car.entity';
import { BookingEntity } from './domain/entities/booking.entity';
import { SearchModule } from './presentation/search/search.module';
import elk_configuration from './core/config/elk_configuration';
import { BrandsModule } from './presentation/brands/brands.module';
import { AuthGuard } from './core/guards/auth.guard';
import { AdminGuard } from './core/guards/admin.guard';
import { BrandEntity } from './domain/entities/brands.entity';
import { StorageBucketService } from './presentation/storage-bucket/storage-bucket.service';
import { StorageBucketModule } from './presentation/storage-bucket/storage-bucket.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration, jwt_configuration, elk_configuration],
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get('database.host'),
        port: config.get('database.port'),
        username: config.get('database.username'),
        password: config.get('database.password'),
        database: config.get('database.name'),
        entities: [BrandEntity, UserEntity, CarEntity, BookingEntity],
        autoLoadEntities: true,
        logging: ['query', 'error'],
      }),
    }),
    AuthModule,
    UsersModule,
    CarsModule,
    SearchModule,
    BrandsModule,
    StorageBucketModule,
  ],
  controllers: [AppController],
  providers: [
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: AdminGuard,
    },
    AppService,
    StorageBucketService,
  ],
})
export class AppModule {}

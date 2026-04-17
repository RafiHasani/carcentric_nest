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
import { AuthGuard } from './presentation/auth/auth.guard';
import { CarsModule } from './presentation/cars/cars.module';
import { CarsController } from './presentation/cars/cars.controller';
import { UserEntity } from './domain/entities/user.entity';
import { CarEntity } from './domain/entities/car.entity';
import { BookingEntity } from './domain/entities/booking.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration, jwt_configuration],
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
        entities: [UserEntity, CarEntity, BookingEntity],
        autoLoadEntities: true,
        synchronize: true,
        logging: ['error'],
      }),
    }),
    AuthModule,
    UsersModule,
    CarsModule,
  ],
  controllers: [AppController],
  providers: [
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
    AppService,
  ],
})
export class AppModule {}

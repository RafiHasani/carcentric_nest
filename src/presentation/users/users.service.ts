import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from 'src/domain/entities/user.entity';
import { Repository } from 'typeorm';
import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { UserNotFoundException } from 'src/core/common/exceptions/exceptions';
import { UpdateUserDto } from './dtos/update_user_dto';
import { UserModel } from 'src/domain/entities/models/user.model';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private userRepo: Repository<UserEntity>,
  ) {}

  async getUserProfile(userId: string): Promise<UserEntity> {
    try {
      const user = await this.userRepo.findOneBy({ id: userId });

      if (!user) {
        throw new UserNotFoundException(userId);
      }

      return user;
    } catch (error) {
      if (error instanceof UserNotFoundException) throw error;

      throw new InternalServerErrorException('Error fetching user entity');
    }
  }

  async updateUserProfile(
    userId: string,
    dto: UpdateUserDto,
  ): Promise<UserModel> {
    try {
      const user = await this.userRepo.preload({
        id: userId,
        ...dto,
      });

      if (!user) {
        throw new UserNotFoundException(userId);
      }

      const updatedUser = await this.userRepo.save(user);

      return UserModel.fromEntity(updatedUser);
    } catch (error) {
      if (error instanceof UserNotFoundException) throw error;

      throw new InternalServerErrorException('Error fetching user entity');
    }
  }
}

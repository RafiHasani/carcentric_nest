import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from 'src/domain/entities/user.entity';
import { Repository } from 'typeorm';
import { SignUpDto } from './../auth/dtos/signup_dto';
import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { UserNotFoundException } from 'src/core/common/exceptions/exceptions';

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
}

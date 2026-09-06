import UploadFileResponseModel from './../../domain/models/upload_file_response.model';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from 'src/domain/entities/user.entity';
import { Repository } from 'typeorm';
import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { UserNotFoundException } from 'src/core/common/exceptions/exceptions';
import { UpdateUserDto } from './dtos/update_user_dto';
import { UserModel } from 'src/domain/models/user.model';
import { UploadUrlsDto } from '../storage-bucket/dtos/upload_url_dto';
import { StorageBucketService } from '../storage-bucket/storage-bucket.service';
import { Constants } from 'src/core/common/constants';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private userRepo: Repository<UserEntity>,
    private storageService: StorageBucketService,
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

  async uploadProfileImage(
    dto: UploadUrlsDto,
  ): Promise<UploadFileResponseModel | undefined> {
    const uploadResponse = await this.storageService.getPresignedUrl(
      Constants.usersBucket,
      dto.files,
    );

    return uploadResponse.at[0];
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

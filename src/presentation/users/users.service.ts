import { OperationFailedException } from './../../core/common/exceptions/exceptions';
import UploadFileResponseModel from './../../domain/models/upload_file_response.model';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from 'src/domain/entities/user.entity';
import { Repository } from 'typeorm';
import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { UserNotFoundException } from 'src/core/common/exceptions/exceptions';
import { UpdateUserDto } from './dtos/update_user_dto';
import { UserModel } from 'src/domain/models/user.model';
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
    userId: string,
    file: Express.Multer.File,
  ): Promise<UserModel | undefined> {
    try {
      const subFolder = 'profiles/';
      const targetFileKey = `${subFolder}${file.originalname}`;

      const uploadResponse = await this.storageService.uploadFile(
        Constants.usersProfileBucket,
        targetFileKey,
        file.buffer,
        file.mimetype,
      );

      if (uploadResponse.$metadata.httpStatusCode != 200) {
        throw new OperationFailedException(
          'somthing went wrong during file upload on storage',
        );
      }

      const imageUrl = await this.storageService.getPresignedUrlByKey({
        bucket: Constants.usersProfileBucket,
        fileKey: targetFileKey,
        expiresIn: 604800,
      });

      var user = await this.userRepo.findOneBy({ id: userId });

      if (!user) {
        throw new UserNotFoundException(userId);
      }

      // user.avatar = `${Constants.usersProfileBucket}/${subFolder}${file.originalname}`;
      user.avatar = imageUrl;

      await this.userRepo.save(user);

      return UserModel.fromEntity(user);
    } catch (error) {
      if (error instanceof OperationFailedException) throw error;

      throw new OperationFailedException('Error fetching user entity');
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

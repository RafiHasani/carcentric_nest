import { InjectRepository } from '@nestjs/typeorm';
import { SignInDto } from './dtos/signin_dto';
import { SignUpDto } from './dtos/signup_dto';
import { UserEntity } from 'src/domain/entities/user.entity';
import { Repository } from 'typeorm';
import { HashMaker } from 'src/core/utils/hash_maker';
import { JwtService } from '@nestjs/jwt';
import { DuplicateUsernameException } from 'src/core/common/exceptions/exceptions';
import { UserModel } from 'src/domain/models/user.model';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UploadUrlsDto } from '../storage-bucket/dtos/upload_url_dto';
import { StorageBucketService } from '../storage-bucket/storage-bucket.service';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(UserEntity)
    private userRepo: Repository<UserEntity>,
    private jwtService: JwtService,
  ) {}

  async SignUp(
    dto: SignUpDto,
  ): Promise<{ user: UserModel; access_token: string }> {
    console.log(dto);

    const { username, password } = dto;

    const isDuplicateuser = await this.userRepo.findOneBy({ username });
    if (isDuplicateuser) {
      throw new DuplicateUsernameException(username);
    }

    const hashedPassword = await HashMaker.hashPassword(password);

    const userEntity = this.userRepo.create({
      ...dto,
      password: hashedPassword,
    });

    await this.userRepo.save(userEntity);

    const payload = {
      id: userEntity.id,
      username: userEntity.username,
      role: userEntity.role,
    };

    const jwt = await this.jwtService.signAsync(payload, { expiresIn: '30d' });

    const user = UserModel.fromEntity(userEntity);

    if (!user) {
      throw new Error('Something went wrong');
    }

    return {
      user,
      access_token: jwt,
    };
  }

  async SignIn(
    dto: SignInDto,
  ): Promise<{ user: UserModel; access_token: string }> {
    console.log(dto);

    const { username, password } = dto;

    const userEntity = await this.userRepo.findOneBy({ username });

    if (!userEntity) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isMatch = await HashMaker.comparePassword(
      password,
      userEntity.password,
    );

    if (!isMatch) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = {
      id: userEntity.id,
      username: userEntity.username,
      role: userEntity.role,
    };

    const jwt = await this.jwtService.signAsync(payload, { expiresIn: '1d' });

    const user = UserModel.fromEntity(userEntity);

    if (!user) {
      throw new Error('Something went wrong');
    }

    return {
      user,
      access_token: jwt,
    };
  }
}

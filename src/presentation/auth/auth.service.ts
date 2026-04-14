import { InjectRepository } from '@nestjs/typeorm';
import { SignInDto } from './dtos/signin_dto';
import { SignUpDto } from './dtos/signup_dto';
import {
  HttpException,
  HttpStatus,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { UserEntity } from 'src/domain/entities/user.entity';
import { Repository } from 'typeorm';
import { HashMaker } from 'src/core/utils/hash_maker';
import { JwtService } from '@nestjs/jwt';
import { DuplicateUsernameException } from 'src/core/common/exceptions/exceptions';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(UserEntity)
    private userRepo: Repository<UserEntity>,
    private jwtService: JwtService,
  ) {}

  async SignUp(
    dto: SignUpDto,
  ): Promise<{ user: UserEntity; access_token: string }> {
    console.log(dto);

    const { username, password } = dto;

    const isDuplicateuser = await this.userRepo.findOneBy({ username });
    if (isDuplicateuser) {
      throw new DuplicateUsernameException(username);
    }

    const hashedPassword = await HashMaker.hashPassword(dto.password);

    const user = this.userRepo.create({ ...dto, password: hashedPassword });

    await this.userRepo.save(user);

    const payload = {
      sub: user.id,
      username: user.username,
      role: user.role,
    };

    const jwt = await this.jwtService.signAsync(payload, { expiresIn: '1d' });

    return {
      user,
      access_token: jwt,
    };
  }

  async SignIn(
    dto: SignInDto,
  ): Promise<{ user: UserEntity; access_token: string }> {
    console.log(dto);

    const { username, password } = dto;

    const user = await this.userRepo.findOneBy({ username });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isMatch = await HashMaker.comparePassword(password, user.password);

    if (!isMatch) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = {
      sub: user.id,
      username: user.username,
      role: user.role,
    };

    const jwt = await this.jwtService.signAsync(payload, { expiresIn: '1d' });

    return {
      user,
      access_token: jwt,
    };
  }
}

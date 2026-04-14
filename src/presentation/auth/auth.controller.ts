import { UsersService } from './../users/users.service';
import { AuthService } from './auth.service';
import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Get,
  Post,
  Request,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { SignUpDto } from './dtos/signup_dto';
import { SignInDto } from './dtos/signin_dto';
import { AuthGuard } from './auth.guard';
import { Public } from 'src/core/infrustructure/public.decorator';

@Controller('auth')
export class AuthController {
  constructor(
    private authService: AuthService,
    private usersService: UsersService,
  ) {}

  @UseInterceptors(ClassSerializerInterceptor)
  @Public()
  @Post('signin')
  async signin(@Body() dto: SignInDto) {
    const { user, access_token } = await this.authService.SignIn(dto);
    return { ...user, access_token };
  }
  @UseInterceptors(ClassSerializerInterceptor)
  @Public()
  @Post('signup')
  async signup(@Body() dto: SignUpDto) {
    const { user, access_token } = await this.authService.SignUp(dto);
    return { ...user, access_token };
  }
  @UseInterceptors(ClassSerializerInterceptor)
  @Get('profile')
  @UseGuards(AuthGuard)
  getProfile(@Request() req) {
    const userID = req.user.sub;
    const user = this.usersService.getUserProfile(userID);
    return user;
  }
}

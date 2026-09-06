import { AuthService } from './auth.service';
import { Body, Controller, Post } from '@nestjs/common';
import { SignUpDto } from './dtos/signup_dto';
import { SignInDto } from './dtos/signin_dto';
import { Public } from 'src/core/decorators/public.decorator';
import { UploadUrlsDto } from '../storage-bucket/dtos/upload_url_dto';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Public()
  @Post('signin')
  async signin(@Body() dto: SignInDto) {
    const { user, access_token } = await this.authService.SignIn(dto);
    return { ...user, access_token };
  }
  @Public()
  @Post('signup')
  async signup(@Body() dto: SignUpDto) {
    const { user, access_token } = await this.authService.SignUp(dto);
    return { ...user, access_token };
  }
}

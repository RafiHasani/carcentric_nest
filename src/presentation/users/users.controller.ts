import { UploadUrlsDto } from '../storage-bucket/dtos/upload_url_dto';
import { UpdateUserDto } from './dtos/update_user_dto';
import { UsersService } from './users.service';
import {
  Body,
  Controller,
  Get,
  Patch,
  Request,
  UseGuards,
} from '@nestjs/common';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get('profile')
  getProfile(@Request() req) {
    const userID = req.user.sub;
    const user = this.usersService.getUserProfile(userID);
    return user;
  }

  @Patch('profile')
  updateProfile(@Request() req, @Body() dto: UpdateUserDto) {
    const userID = req.user.sub;
    const user = this.usersService.updateUserProfile(userID, dto);
    return user;
  }

  @Get('uploadprofile')
  async uploadProfile(@Body() dto: UploadUrlsDto) {
    const response = await this.usersService.uploadProfileImage(dto);
    return { response };
  }
}

import { FileInterceptor } from '@nestjs/platform-express';
import { UploadFilesDto } from '../storage-bucket/dtos/upload_file_dto';
import { UpdateUserDto } from './dtos/update_user_dto';
import { UsersService } from './users.service';
import {
  Body,
  Controller,
  Get,
  Patch,
  Post,
  Request,
  UploadedFile,
  UseGuards,
  UseInterceptors,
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
    const userID = req.user.id;
    const user = this.usersService.updateUserProfile(userID, dto);
    return user;
  }

  @Post('uploadprofile')
  @UseInterceptors(
    FileInterceptor('file', { limits: { files: 1, fileSize: 1048576 } }),
  )
  async uploadProfile(
    @Request() req,
    @UploadedFile() file: Express.Multer.File,
  ) {
    const userID = req.user.id;
    console.log(userID);
    const response = await this.usersService.uploadProfileImage(userID, file);
    return response;
  }
}

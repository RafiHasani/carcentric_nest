import {
  IsEmail,
  isEmail,
  IsNotEmpty,
  isNotEmptyObject,
  IsString,
  Length,
  Matches,
} from 'class-validator';
import { Constants } from 'src/core/common/constants';
export class SignInDto {
  @IsNotEmpty()
  @IsString()
  @IsEmail()
  username: string;

  @IsNotEmpty()
  @IsString()
  @Matches(Constants.PASSWORD_REGEX, {
    message:
      'Password must be 8-25 characters long and include at least one uppercase, lowercase, number, and special character',
  })
  password: string;
}

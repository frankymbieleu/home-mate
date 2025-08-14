import { IsEmail, IsNotEmpty, IsString } from '@nestjs/class-validator';

export class UserDto {
  @IsEmail()
  @IsNotEmpty()
  email: string;
  @IsNotEmpty()
  password: string;
}

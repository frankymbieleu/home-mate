import {
  Body,
  Controller,
  Post,
  Get,
  HttpCode,
  HttpStatus,
  UseGuards,
  Request,
} from '@nestjs/common';
 import { AuthService } from './auth.service';
import { request } from 'http';
import { UsersService } from '../users/users.service';
import { UserDto } from '../users/dtos/user.dto';
import { JwtAuthGuard } from './jwt.auth.guard';
import { Serialize } from 'src/core/interceptors/serialize.interceptor';
import { UserSummaryDto } from '../users/dtos/user.summary.dto';
   
@Controller('auth')
export class AuthController {
  constructor(
    private auth: AuthService,
    private userService: UsersService,
  ) {}

  @Post('signin')
  @HttpCode(HttpStatus.OK)
  async signIn(@Body() userDto: UserDto) {
    return await this.auth.signIn(userDto?.email, userDto?.password);
  }
  @Post('signup')
  //@Serialize(UserSummaryDto)
  async createUser(@Body() userDto: UserDto,) {
    const user = await this.auth.signUp(userDto?.email, userDto?.password);
   
    return user;
  }
  @Get('')
  @UseGuards(JwtAuthGuard)
  @Serialize(UserSummaryDto)
  async authenticate(@Request() request: RequestWithUser) {
    const userId = request.user.userId['sub'];
    return await this.userService.findOne(userId);
  }
}
type RequestWithUser = { user: { userId: number } };

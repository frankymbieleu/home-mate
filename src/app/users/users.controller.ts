import {
  Body,
  Controller,
  Post,
  Get,
  Param,
  Query,
  Delete,
  Patch,
  Session,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import { UserDto } from './dtos/user.dto';
import { UsersService } from './users.service';
import { UpdateUserDto } from './dtos/update.user.dto';
 
import { UserSummaryDto } from './dtos/user.summary.dto';
import { AuthService } from '../auth/auth.service'; 
import { JwtAuthGuard } from '../auth/jwt.auth.guard';
import { Serialize } from 'src/core/interceptors/serialize.interceptor';
 

@Controller('user')
//@UseInterceptors(CurrentUserInterceptor)
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(
    private usersService: UsersService,
    private auth: AuthService,
  ) {}

  @Get('current')
  current(@Session() session: any) {
    return this.usersService.findOne(session.userId);
  }
  @Post('register')
  @Serialize(UserSummaryDto)
  async createUser(@Body() userDto: UserDto, @Session() session: any) {
    const user = await this.auth.signUp(userDto?.email, userDto?.password);
    return user;
  }



  @Post('signout')
  signOut(@Session() session: any) {
    session.userId = null;
  }
  @Get(':id')
  @Serialize(UserSummaryDto)
  async getUser(@Param('id') id: string) {
    return this.usersService.findOne(parseInt(id));
  }

  @Get()
  findUser(@Query('email') email: string) {
    return this.usersService.find(email);
  }

  @Delete(':id')
  async deleteUser(@Param('id') id: string) {
    return this.usersService.remove(parseInt(id));
  }
  @Patch(':id')
  async updateUser(@Param('id') id: number, @Body() attrs: UpdateUserDto) {
    return this.usersService.update(id, attrs);
  }
}

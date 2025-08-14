import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { hash, compare } from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async signUp(email: string, password: string) {
    /*const users = await this.usersService.find(email);
    if (users.length) {
      throw new BadRequestException('Email in use');
    }
    const hashPassword = await this.hashPassword(password);
    const user = await this.usersService.create(email, hashPassword);
    return await this.authenticateUser(user.id);*/
  }

  async signIn(email: string, password: string) {
    const [user] = await this.usersService.find(email);
    if (!user) {
      throw new NotFoundException("L'utilisateur n'existe pas");
    }
    const isSamePassword = await this.isPasswordValid(password, user.password);

    if (!isSamePassword) {
      throw new BadRequestException('Le mot de passe ne correspond pas');
    }
    return await this.authenticateUser(user.id);
  }

  private async authenticateUser(userId: number) {
    const payload = { sub: userId };
    return {
      access_token:  this.jwtService.sign(payload),
    };
  }
  private async hashPassword(password: string) {
    const hashPassword = await hash(password, 12);
    return hashPassword;
  }

  private async isPasswordValid(password: string, hashPassword: string) {
    const isSamePassword = await compare(password, hashPassword);
    return isSamePassword;
  }
}

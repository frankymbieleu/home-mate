import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
export declare class AuthService {
    private usersService;
    private readonly jwtService;
    constructor(usersService: UsersService, jwtService: JwtService);
    signUp(email: string, password: string): Promise<void>;
    signIn(email: string, password: string): Promise<{
        access_token: string;
    }>;
    private authenticateUser;
    private hashPassword;
    private isPasswordValid;
}

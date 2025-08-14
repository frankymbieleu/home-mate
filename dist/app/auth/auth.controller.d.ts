import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';
import { UserDto } from '../users/dtos/user.dto';
export declare class AuthController {
    private auth;
    private userService;
    constructor(auth: AuthService, userService: UsersService);
    signIn(userDto: UserDto): Promise<{
        access_token: string;
    }>;
    createUser(userDto: UserDto): Promise<void>;
    authenticate(request: RequestWithUser): Promise<import("../users/users.entity").User>;
}
type RequestWithUser = {
    user: {
        userId: number;
    };
};
export {};

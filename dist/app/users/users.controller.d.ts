import { UserDto } from './dtos/user.dto';
import { UsersService } from './users.service';
import { UpdateUserDto } from './dtos/update.user.dto';
import { AuthService } from '../auth/auth.service';
export declare class UsersController {
    private usersService;
    private auth;
    constructor(usersService: UsersService, auth: AuthService);
    current(session: any): Promise<import("./users.entity").User>;
    createUser(userDto: UserDto, session: any): Promise<void>;
    signOut(session: any): void;
    getUser(id: string): Promise<import("./users.entity").User>;
    findUser(email: string): Promise<import("./users.entity").User[]>;
    deleteUser(id: string): Promise<import("./users.entity").User>;
    updateUser(id: number, attrs: UpdateUserDto): Promise<import("./users.entity").User>;
}

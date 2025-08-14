import { Message } from 'src/app/message/entities/message.entity';
import { User } from 'src/app/users/users.entity';
export declare class ChatRoom {
    id: number;
    name: string;
    participants: User[];
    messages: Message[];
}

import { ChatRoom } from 'src/app/chat-room/entities/chat-room.entity';
import { User } from 'src/app/users/users.entity';
export declare class Message {
    id: number;
    chatRoom: ChatRoom;
    sender: User;
    content: string;
    sentAt: Date;
}

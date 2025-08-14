import { User } from 'src/app/users/users.entity';
export declare class Event {
    id: number;
    creator: User;
    title: string;
    description: string;
    eventDate: Date;
}

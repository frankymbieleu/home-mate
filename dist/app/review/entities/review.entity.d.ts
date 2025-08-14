import { User } from 'src/app/users/users.entity';
export declare class Review {
    id: number;
    reviewer: User;
    rating: number;
    comment: string;
}

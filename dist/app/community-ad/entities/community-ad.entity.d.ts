import { User } from 'src/app/users/users.entity';
export declare class CommunityAd {
    id: number;
    creator: User;
    title: string;
    content: string;
    postedDate: Date;
}

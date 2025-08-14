import { User } from 'src/app/users/users.entity';
export declare class Payment {
    id: number;
    tenant: User;
    amount: number;
    paymentDate: Date;
    status: string;
}

import { Expose } from "@nestjs/class-transformer";

export class UserSummaryDto{
    @Expose()
    id: number;
    @Expose()
    email: string;
}
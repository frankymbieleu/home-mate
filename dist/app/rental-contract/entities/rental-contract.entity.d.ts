import { User } from 'src/app/users/users.entity';
import { Property } from 'src/app/property/entities/property.entity';
export declare class RentalContract {
    id: number;
    tenant: User;
    property: Property;
    startDate: Date;
    endDate: Date;
    rentAmount: number;
}

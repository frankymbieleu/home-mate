import { User } from 'src/app/users/users.entity';
import { RentalContract } from 'src/app/rental-contract/entities/rental-contract.entity';
import { MaintenanceRequest } from 'src/app/maintenance-request/entities/maintenance-request.entity';
import { PropertyListing } from 'src/app/property-listing/entities/property-listing.entity';
export declare class Property {
    id: number;
    type: string;
    address: string;
    description: string;
    price: number;
    status: string;
    owner: User;
    rentalContracts: RentalContract[];
    maintenanceRequests: MaintenanceRequest[];
    listings: PropertyListing[];
}

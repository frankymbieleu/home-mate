import { PropertyListingService } from './property-listing.service';
import { CreatePropertyListingDto } from './dto/create-property-listing.dto';
import { UpdatePropertyListingDto } from './dto/update-property-listing.dto';
export declare class PropertyListingController {
    private readonly propertyListingService;
    constructor(propertyListingService: PropertyListingService);
    create(createPropertyListingDto: CreatePropertyListingDto): string;
    findAll(): string;
    findOne(id: string): string;
    update(id: string, updatePropertyListingDto: UpdatePropertyListingDto): string;
    remove(id: string): string;
}

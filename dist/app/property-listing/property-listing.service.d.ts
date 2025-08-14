import { CreatePropertyListingDto } from './dto/create-property-listing.dto';
import { UpdatePropertyListingDto } from './dto/update-property-listing.dto';
export declare class PropertyListingService {
    create(createPropertyListingDto: CreatePropertyListingDto): string;
    findAll(): string;
    findOne(id: number): string;
    update(id: number, updatePropertyListingDto: UpdatePropertyListingDto): string;
    remove(id: number): string;
}

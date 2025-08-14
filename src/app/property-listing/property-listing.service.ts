import { Injectable } from '@nestjs/common';
import { CreatePropertyListingDto } from './dto/create-property-listing.dto';
import { UpdatePropertyListingDto } from './dto/update-property-listing.dto';

@Injectable()
export class PropertyListingService {
  create(createPropertyListingDto: CreatePropertyListingDto) {
    return 'This action adds a new propertyListing';
  }

  findAll() {
    return `This action returns all propertyListing`;
  }

  findOne(id: number) {
    return `This action returns a #${id} propertyListing`;
  }

  update(id: number, updatePropertyListingDto: UpdatePropertyListingDto) {
    return `This action updates a #${id} propertyListing`;
  }

  remove(id: number) {
    return `This action removes a #${id} propertyListing`;
  }
}

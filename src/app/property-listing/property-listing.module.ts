import { Module } from '@nestjs/common';
import { PropertyListingService } from './property-listing.service';
import { PropertyListingController } from './property-listing.controller';

@Module({
  controllers: [PropertyListingController],
  providers: [PropertyListingService],
})
export class PropertyListingModule {}

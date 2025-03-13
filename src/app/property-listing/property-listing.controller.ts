import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PropertyListingService } from './property-listing.service';
import { CreatePropertyListingDto } from './dto/create-property-listing.dto';
import { UpdatePropertyListingDto } from './dto/update-property-listing.dto';

@Controller('property-listing')
export class PropertyListingController {
  constructor(private readonly propertyListingService: PropertyListingService) {}

  @Post()
  create(@Body() createPropertyListingDto: CreatePropertyListingDto) {
    return this.propertyListingService.create(createPropertyListingDto);
  }

  @Get()
  findAll() {
    return this.propertyListingService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.propertyListingService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePropertyListingDto: UpdatePropertyListingDto) {
    return this.propertyListingService.update(+id, updatePropertyListingDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.propertyListingService.remove(+id);
  }
}

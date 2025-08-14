import { Test, TestingModule } from '@nestjs/testing';
import { PropertyListingController } from './property-listing.controller';
import { PropertyListingService } from './property-listing.service';

describe('PropertyListingController', () => {
  let controller: PropertyListingController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PropertyListingController],
      providers: [PropertyListingService],
    }).compile();

    controller = module.get<PropertyListingController>(PropertyListingController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

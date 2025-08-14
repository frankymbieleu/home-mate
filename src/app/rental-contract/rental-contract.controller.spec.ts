import { Test, TestingModule } from '@nestjs/testing';
import { RentalContractController } from './rental-contract.controller';
import { RentalContractService } from './rental-contract.service';

describe('RentalContractController', () => {
  let controller: RentalContractController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RentalContractController],
      providers: [RentalContractService],
    }).compile();

    controller = module.get<RentalContractController>(RentalContractController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

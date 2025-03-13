import { Test, TestingModule } from '@nestjs/testing';
import { RentalContractService } from './rental-contract.service';

describe('RentalContractService', () => {
  let service: RentalContractService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RentalContractService],
    }).compile();

    service = module.get<RentalContractService>(RentalContractService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

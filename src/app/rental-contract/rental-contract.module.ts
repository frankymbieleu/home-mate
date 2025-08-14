import { Module } from '@nestjs/common';
import { RentalContractService } from './rental-contract.service';
import { RentalContractController } from './rental-contract.controller';

@Module({
  controllers: [RentalContractController],
  providers: [RentalContractService],
})
export class RentalContractModule {}

import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { RentalContractService } from './rental-contract.service';
import { CreateRentalContractDto } from './dto/create-rental-contract.dto';
import { UpdateRentalContractDto } from './dto/update-rental-contract.dto';

@Controller('rental-contract')
export class RentalContractController {
  constructor(private readonly rentalContractService: RentalContractService) {}

  @Post()
  create(@Body() createRentalContractDto: CreateRentalContractDto) {
    return this.rentalContractService.create(createRentalContractDto);
  }

  @Get()
  findAll() {
    return this.rentalContractService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.rentalContractService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRentalContractDto: UpdateRentalContractDto) {
    return this.rentalContractService.update(+id, updateRentalContractDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.rentalContractService.remove(+id);
  }
}

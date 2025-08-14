import { RentalContractService } from './rental-contract.service';
import { CreateRentalContractDto } from './dto/create-rental-contract.dto';
import { UpdateRentalContractDto } from './dto/update-rental-contract.dto';
export declare class RentalContractController {
    private readonly rentalContractService;
    constructor(rentalContractService: RentalContractService);
    create(createRentalContractDto: CreateRentalContractDto): string;
    findAll(): string;
    findOne(id: string): string;
    update(id: string, updateRentalContractDto: UpdateRentalContractDto): string;
    remove(id: string): string;
}

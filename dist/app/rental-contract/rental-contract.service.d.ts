import { CreateRentalContractDto } from './dto/create-rental-contract.dto';
import { UpdateRentalContractDto } from './dto/update-rental-contract.dto';
export declare class RentalContractService {
    create(createRentalContractDto: CreateRentalContractDto): string;
    findAll(): string;
    findOne(id: number): string;
    update(id: number, updateRentalContractDto: UpdateRentalContractDto): string;
    remove(id: number): string;
}

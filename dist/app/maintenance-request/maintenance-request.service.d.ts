import { CreateMaintenanceRequestDto } from './dto/create-maintenance-request.dto';
import { UpdateMaintenanceRequestDto } from './dto/update-maintenance-request.dto';
export declare class MaintenanceRequestService {
    create(createMaintenanceRequestDto: CreateMaintenanceRequestDto): string;
    findAll(): string;
    findOne(id: number): string;
    update(id: number, updateMaintenanceRequestDto: UpdateMaintenanceRequestDto): string;
    remove(id: number): string;
}

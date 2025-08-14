import { MaintenanceRequestService } from './maintenance-request.service';
import { CreateMaintenanceRequestDto } from './dto/create-maintenance-request.dto';
import { UpdateMaintenanceRequestDto } from './dto/update-maintenance-request.dto';
export declare class MaintenanceRequestController {
    private readonly maintenanceRequestService;
    constructor(maintenanceRequestService: MaintenanceRequestService);
    create(createMaintenanceRequestDto: CreateMaintenanceRequestDto): string;
    findAll(): string;
    findOne(id: string): string;
    update(id: string, updateMaintenanceRequestDto: UpdateMaintenanceRequestDto): string;
    remove(id: string): string;
}

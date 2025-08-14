"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MaintenanceRequestController = void 0;
const common_1 = require("@nestjs/common");
const maintenance_request_service_1 = require("./maintenance-request.service");
const create_maintenance_request_dto_1 = require("./dto/create-maintenance-request.dto");
const update_maintenance_request_dto_1 = require("./dto/update-maintenance-request.dto");
let MaintenanceRequestController = class MaintenanceRequestController {
    maintenanceRequestService;
    constructor(maintenanceRequestService) {
        this.maintenanceRequestService = maintenanceRequestService;
    }
    create(createMaintenanceRequestDto) {
        return this.maintenanceRequestService.create(createMaintenanceRequestDto);
    }
    findAll() {
        return this.maintenanceRequestService.findAll();
    }
    findOne(id) {
        return this.maintenanceRequestService.findOne(+id);
    }
    update(id, updateMaintenanceRequestDto) {
        return this.maintenanceRequestService.update(+id, updateMaintenanceRequestDto);
    }
    remove(id) {
        return this.maintenanceRequestService.remove(+id);
    }
};
exports.MaintenanceRequestController = MaintenanceRequestController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_maintenance_request_dto_1.CreateMaintenanceRequestDto]),
    __metadata("design:returntype", void 0)
], MaintenanceRequestController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], MaintenanceRequestController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MaintenanceRequestController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_maintenance_request_dto_1.UpdateMaintenanceRequestDto]),
    __metadata("design:returntype", void 0)
], MaintenanceRequestController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MaintenanceRequestController.prototype, "remove", null);
exports.MaintenanceRequestController = MaintenanceRequestController = __decorate([
    (0, common_1.Controller)('maintenance-request'),
    __metadata("design:paramtypes", [maintenance_request_service_1.MaintenanceRequestService])
], MaintenanceRequestController);
//# sourceMappingURL=maintenance-request.controller.js.map
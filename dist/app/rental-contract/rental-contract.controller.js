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
exports.RentalContractController = void 0;
const common_1 = require("@nestjs/common");
const rental_contract_service_1 = require("./rental-contract.service");
const create_rental_contract_dto_1 = require("./dto/create-rental-contract.dto");
const update_rental_contract_dto_1 = require("./dto/update-rental-contract.dto");
let RentalContractController = class RentalContractController {
    rentalContractService;
    constructor(rentalContractService) {
        this.rentalContractService = rentalContractService;
    }
    create(createRentalContractDto) {
        return this.rentalContractService.create(createRentalContractDto);
    }
    findAll() {
        return this.rentalContractService.findAll();
    }
    findOne(id) {
        return this.rentalContractService.findOne(+id);
    }
    update(id, updateRentalContractDto) {
        return this.rentalContractService.update(+id, updateRentalContractDto);
    }
    remove(id) {
        return this.rentalContractService.remove(+id);
    }
};
exports.RentalContractController = RentalContractController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_rental_contract_dto_1.CreateRentalContractDto]),
    __metadata("design:returntype", void 0)
], RentalContractController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], RentalContractController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], RentalContractController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_rental_contract_dto_1.UpdateRentalContractDto]),
    __metadata("design:returntype", void 0)
], RentalContractController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], RentalContractController.prototype, "remove", null);
exports.RentalContractController = RentalContractController = __decorate([
    (0, common_1.Controller)('rental-contract'),
    __metadata("design:paramtypes", [rental_contract_service_1.RentalContractService])
], RentalContractController);
//# sourceMappingURL=rental-contract.controller.js.map
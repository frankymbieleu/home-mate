"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RentalContractService = void 0;
const common_1 = require("@nestjs/common");
let RentalContractService = class RentalContractService {
    create(createRentalContractDto) {
        return 'This action adds a new rentalContract';
    }
    findAll() {
        return `This action returns all rentalContract`;
    }
    findOne(id) {
        return `This action returns a #${id} rentalContract`;
    }
    update(id, updateRentalContractDto) {
        return `This action updates a #${id} rentalContract`;
    }
    remove(id) {
        return `This action removes a #${id} rentalContract`;
    }
};
exports.RentalContractService = RentalContractService;
exports.RentalContractService = RentalContractService = __decorate([
    (0, common_1.Injectable)()
], RentalContractService);
//# sourceMappingURL=rental-contract.service.js.map
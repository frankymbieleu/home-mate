"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RentalContractModule = void 0;
const common_1 = require("@nestjs/common");
const rental_contract_service_1 = require("./rental-contract.service");
const rental_contract_controller_1 = require("./rental-contract.controller");
let RentalContractModule = class RentalContractModule {
};
exports.RentalContractModule = RentalContractModule;
exports.RentalContractModule = RentalContractModule = __decorate([
    (0, common_1.Module)({
        controllers: [rental_contract_controller_1.RentalContractController],
        providers: [rental_contract_service_1.RentalContractService],
    })
], RentalContractModule);
//# sourceMappingURL=rental-contract.module.js.map
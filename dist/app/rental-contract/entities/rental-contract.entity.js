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
Object.defineProperty(exports, "__esModule", { value: true });
exports.RentalContract = void 0;
const typeorm_1 = require("typeorm");
const users_entity_1 = require("../../users/users.entity");
const property_entity_1 = require("../../property/entities/property.entity");
let RentalContract = class RentalContract {
    id;
    tenant;
    property;
    startDate;
    endDate;
    rentAmount;
};
exports.RentalContract = RentalContract;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], RentalContract.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => users_entity_1.User, (user) => user.rentalContracts),
    __metadata("design:type", users_entity_1.User)
], RentalContract.prototype, "tenant", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => property_entity_1.Property, (property) => property.rentalContracts),
    __metadata("design:type", property_entity_1.Property)
], RentalContract.prototype, "property", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Date)
], RentalContract.prototype, "startDate", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Date)
], RentalContract.prototype, "endDate", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], RentalContract.prototype, "rentAmount", void 0);
exports.RentalContract = RentalContract = __decorate([
    (0, typeorm_1.Entity)()
], RentalContract);
//# sourceMappingURL=rental-contract.entity.js.map
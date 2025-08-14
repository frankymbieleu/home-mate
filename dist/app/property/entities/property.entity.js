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
exports.Property = void 0;
const typeorm_1 = require("typeorm");
const users_entity_1 = require("../../users/users.entity");
const rental_contract_entity_1 = require("../../rental-contract/entities/rental-contract.entity");
const maintenance_request_entity_1 = require("../../maintenance-request/entities/maintenance-request.entity");
const property_listing_entity_1 = require("../../property-listing/entities/property-listing.entity");
let Property = class Property {
    id;
    type;
    address;
    description;
    price;
    status;
    owner;
    rentalContracts;
    maintenanceRequests;
    listings;
};
exports.Property = Property;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Property.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Property.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Property.prototype, "address", void 0);
__decorate([
    (0, typeorm_1.Column)('text'),
    __metadata("design:type", String)
], Property.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], Property.prototype, "price", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 'available' }),
    __metadata("design:type", String)
], Property.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => users_entity_1.User, (user) => user.properties, { eager: true }),
    __metadata("design:type", users_entity_1.User)
], Property.prototype, "owner", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => rental_contract_entity_1.RentalContract, (contract) => contract.property),
    __metadata("design:type", Array)
], Property.prototype, "rentalContracts", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => maintenance_request_entity_1.MaintenanceRequest, (request) => request.property),
    __metadata("design:type", Array)
], Property.prototype, "maintenanceRequests", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => property_listing_entity_1.PropertyListing, (listing) => listing.property),
    __metadata("design:type", Array)
], Property.prototype, "listings", void 0);
exports.Property = Property = __decorate([
    (0, typeorm_1.Entity)()
], Property);
//# sourceMappingURL=property.entity.js.map
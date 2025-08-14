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
exports.MaintenanceRequest = void 0;
const property_entity_1 = require("../../property/entities/property.entity");
const typeorm_1 = require("typeorm");
let MaintenanceRequest = class MaintenanceRequest {
    id;
    property;
    description;
    status;
};
exports.MaintenanceRequest = MaintenanceRequest;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], MaintenanceRequest.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => property_entity_1.Property, (property) => property.maintenanceRequests),
    __metadata("design:type", property_entity_1.Property)
], MaintenanceRequest.prototype, "property", void 0);
__decorate([
    (0, typeorm_1.Column)('text'),
    __metadata("design:type", String)
], MaintenanceRequest.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 'pending' }),
    __metadata("design:type", String)
], MaintenanceRequest.prototype, "status", void 0);
exports.MaintenanceRequest = MaintenanceRequest = __decorate([
    (0, typeorm_1.Entity)()
], MaintenanceRequest);
//# sourceMappingURL=maintenance-request.entity.js.map
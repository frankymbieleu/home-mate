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
exports.PropertyListingController = void 0;
const common_1 = require("@nestjs/common");
const property_listing_service_1 = require("./property-listing.service");
const create_property_listing_dto_1 = require("./dto/create-property-listing.dto");
const update_property_listing_dto_1 = require("./dto/update-property-listing.dto");
let PropertyListingController = class PropertyListingController {
    propertyListingService;
    constructor(propertyListingService) {
        this.propertyListingService = propertyListingService;
    }
    create(createPropertyListingDto) {
        return this.propertyListingService.create(createPropertyListingDto);
    }
    findAll() {
        return this.propertyListingService.findAll();
    }
    findOne(id) {
        return this.propertyListingService.findOne(+id);
    }
    update(id, updatePropertyListingDto) {
        return this.propertyListingService.update(+id, updatePropertyListingDto);
    }
    remove(id) {
        return this.propertyListingService.remove(+id);
    }
};
exports.PropertyListingController = PropertyListingController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_property_listing_dto_1.CreatePropertyListingDto]),
    __metadata("design:returntype", void 0)
], PropertyListingController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], PropertyListingController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], PropertyListingController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_property_listing_dto_1.UpdatePropertyListingDto]),
    __metadata("design:returntype", void 0)
], PropertyListingController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], PropertyListingController.prototype, "remove", null);
exports.PropertyListingController = PropertyListingController = __decorate([
    (0, common_1.Controller)('property-listing'),
    __metadata("design:paramtypes", [property_listing_service_1.PropertyListingService])
], PropertyListingController);
//# sourceMappingURL=property-listing.controller.js.map
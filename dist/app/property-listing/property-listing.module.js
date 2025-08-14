"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PropertyListingModule = void 0;
const common_1 = require("@nestjs/common");
const property_listing_service_1 = require("./property-listing.service");
const property_listing_controller_1 = require("./property-listing.controller");
let PropertyListingModule = class PropertyListingModule {
};
exports.PropertyListingModule = PropertyListingModule;
exports.PropertyListingModule = PropertyListingModule = __decorate([
    (0, common_1.Module)({
        controllers: [property_listing_controller_1.PropertyListingController],
        providers: [property_listing_service_1.PropertyListingService],
    })
], PropertyListingModule);
//# sourceMappingURL=property-listing.module.js.map
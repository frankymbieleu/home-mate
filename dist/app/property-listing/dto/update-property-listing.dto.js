"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdatePropertyListingDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_property_listing_dto_1 = require("./create-property-listing.dto");
class UpdatePropertyListingDto extends (0, mapped_types_1.PartialType)(create_property_listing_dto_1.CreatePropertyListingDto) {
}
exports.UpdatePropertyListingDto = UpdatePropertyListingDto;
//# sourceMappingURL=update-property-listing.dto.js.map
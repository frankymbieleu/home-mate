"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateCommunityAdDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_community_ad_dto_1 = require("./create-community-ad.dto");
class UpdateCommunityAdDto extends (0, mapped_types_1.PartialType)(create_community_ad_dto_1.CreateCommunityAdDto) {
}
exports.UpdateCommunityAdDto = UpdateCommunityAdDto;
//# sourceMappingURL=update-community-ad.dto.js.map
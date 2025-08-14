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
exports.CommunityAdController = void 0;
const common_1 = require("@nestjs/common");
const community_ad_service_1 = require("./community-ad.service");
const create_community_ad_dto_1 = require("./dto/create-community-ad.dto");
const update_community_ad_dto_1 = require("./dto/update-community-ad.dto");
let CommunityAdController = class CommunityAdController {
    communityAdService;
    constructor(communityAdService) {
        this.communityAdService = communityAdService;
    }
    create(createCommunityAdDto) {
        return this.communityAdService.create(createCommunityAdDto);
    }
    findAll() {
        return this.communityAdService.findAll();
    }
    findOne(id) {
        return this.communityAdService.findOne(+id);
    }
    update(id, updateCommunityAdDto) {
        return this.communityAdService.update(+id, updateCommunityAdDto);
    }
    remove(id) {
        return this.communityAdService.remove(+id);
    }
};
exports.CommunityAdController = CommunityAdController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_community_ad_dto_1.CreateCommunityAdDto]),
    __metadata("design:returntype", void 0)
], CommunityAdController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CommunityAdController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CommunityAdController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_community_ad_dto_1.UpdateCommunityAdDto]),
    __metadata("design:returntype", void 0)
], CommunityAdController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CommunityAdController.prototype, "remove", null);
exports.CommunityAdController = CommunityAdController = __decorate([
    (0, common_1.Controller)('community-ad'),
    __metadata("design:paramtypes", [community_ad_service_1.CommunityAdService])
], CommunityAdController);
//# sourceMappingURL=community-ad.controller.js.map
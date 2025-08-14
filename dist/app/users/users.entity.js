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
exports.User = void 0;
const abstract_entity_1 = require("../../core/entities/abstract.entity");
const typeorm_1 = require("typeorm");
const property_entity_1 = require("../property/entities/property.entity");
const rental_contract_entity_1 = require("../rental-contract/entities/rental-contract.entity");
const payment_entity_1 = require("../payment/entities/payment.entity");
const community_ad_entity_1 = require("../community-ad/entities/community-ad.entity");
const review_entity_1 = require("../review/entities/review.entity");
const chat_room_entity_1 = require("../chat-room/entities/chat-room.entity");
const event_entity_1 = require("../event/entities/event.entity");
let User = class User extends abstract_entity_1.AbstractEntity {
    firstName;
    lastName;
    email;
    phoneNumber;
    password;
    role;
    properties;
    rentalContracts;
    payments;
    communityAds;
    events;
    reviews;
    chatRooms;
};
exports.User = User;
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], User.prototype, "firstName", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], User.prototype, "lastName", void 0);
__decorate([
    (0, typeorm_1.Column)({ unique: true }),
    __metadata("design:type", String)
], User.prototype, "email", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], User.prototype, "phoneNumber", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], User.prototype, "password", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 'tenant' }),
    __metadata("design:type", String)
], User.prototype, "role", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => property_entity_1.Property, (property) => property.owner),
    __metadata("design:type", Array)
], User.prototype, "properties", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => rental_contract_entity_1.RentalContract, (contract) => contract.tenant),
    __metadata("design:type", Array)
], User.prototype, "rentalContracts", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => payment_entity_1.Payment, (payment) => payment.tenant),
    __metadata("design:type", Array)
], User.prototype, "payments", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => community_ad_entity_1.CommunityAd, (ad) => ad.creator),
    __metadata("design:type", Array)
], User.prototype, "communityAds", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => event_entity_1.Event, (event) => event.creator),
    __metadata("design:type", Array)
], User.prototype, "events", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => review_entity_1.Review, (review) => review.reviewer),
    __metadata("design:type", Array)
], User.prototype, "reviews", void 0);
__decorate([
    (0, typeorm_1.ManyToMany)(() => chat_room_entity_1.ChatRoom, (chatRoom) => chatRoom.participants),
    __metadata("design:type", Array)
], User.prototype, "chatRooms", void 0);
exports.User = User = __decorate([
    (0, typeorm_1.Entity)()
], User);
//# sourceMappingURL=users.entity.js.map
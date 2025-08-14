"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const config_1 = require("@nestjs/config");
const users_module_1 = require("./app/users/users.module");
const auth_module_1 = require("./app/auth/auth.module");
const rental_contract_module_1 = require("./app/rental-contract/rental-contract.module");
const payment_module_1 = require("./app/payment/payment.module");
const maintenance_request_module_1 = require("./app/maintenance-request/maintenance-request.module");
const property_listing_module_1 = require("./app/property-listing/property-listing.module");
const community_ad_module_1 = require("./app/community-ad/community-ad.module");
const event_module_1 = require("./app/event/event.module");
const review_module_1 = require("./app/review/review.module");
const chat_room_module_1 = require("./app/chat-room/chat-room.module");
const message_module_1 = require("./app/message/message.module");
const property_module_1 = require("./app/property/property.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                envFilePath: `.env.${process.env.NODE_ENV}`,
            }),
            typeorm_1.TypeOrmModule.forRootAsync({
                inject: [config_1.ConfigService],
                useFactory: (configService) => ({
                    type: 'sqlite',
                    database: configService.get('DB_NAME'),
                    entities: [__dirname + '/**/*.entity{.ts,.js}'],
                    synchronize: true,
                }),
            }),
            users_module_1.UsersModule,
            auth_module_1.AuthModule,
            property_module_1.PropertyModule,
            rental_contract_module_1.RentalContractModule,
            payment_module_1.PaymentModule,
            maintenance_request_module_1.MaintenanceRequestModule,
            property_listing_module_1.PropertyListingModule,
            community_ad_module_1.CommunityAdModule,
            event_module_1.EventModule,
            review_module_1.ReviewModule,
            chat_room_module_1.ChatRoomModule,
            message_module_1.MessageModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map
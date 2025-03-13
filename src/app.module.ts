import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
 
import { ConfigModule, ConfigService } from '@nestjs/config';
import { User } from './app/users/users.entity';
import { UsersModule } from './app/users/users.module';
import { AuthModule } from './app/auth/auth.module';
import { PropertyModule } from './property/property.module';
import { RentalContractModule } from './rental-contract/rental-contract.module';
import { PaymentModule } from './payment/payment.module';
import { MaintenanceRequestModule } from './maintenance-request/maintenance-request.module';
import { PropertyListingModule } from './property-listing/property-listing.module';
import { CommunityAdModule } from './community-ad/community-ad.module';
import { ImportModule } from './{/import/import.module';
import { EventModule } from './event/event.module';
import { ReviewModule } from './review/review.module';
import { ChatRoomModule } from './chat-room/chat-room.module';
import { MessageModule } from './message/message.module';
 

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: `.env.${process.env.NODE_ENV}`,
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'sqlite',
        database: configService.get<string>('DB_NAME'),
        entities: [User],
        synchronize: true,
      }),
    }),
    UsersModule,
    AuthModule,
    PropertyModule,
    RentalContractModule,
    PaymentModule,
    MaintenanceRequestModule,
    PropertyListingModule,
    CommunityAdModule,
    ImportModule,
    EventModule,
    ReviewModule,
    ChatRoomModule,
    MessageModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

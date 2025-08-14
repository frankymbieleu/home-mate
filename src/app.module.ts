import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
 
import { ConfigModule, ConfigService } from '@nestjs/config';
import { User } from './app/users/users.entity';
import { UsersModule } from './app/users/users.module';
import { AuthModule } from './app/auth/auth.module';
import { RentalContractModule } from './app/rental-contract/rental-contract.module';
import { PaymentModule } from './app/payment/payment.module';
import { MaintenanceRequestModule } from './app/maintenance-request/maintenance-request.module';
import { PropertyListingModule } from './app/property-listing/property-listing.module';
import { CommunityAdModule } from './app/community-ad/community-ad.module';
import { EventModule } from './app/event/event.module';
import { ReviewModule } from './app/review/review.module';
import { ChatRoomModule } from './app/chat-room/chat-room.module';
import { MessageModule } from './app/message/message.module';
import { ChatRoom } from './app/chat-room/entities/chat-room.entity';
import { PropertyModule } from './app/property/property.module';

 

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
        entities:[__dirname + '/**/*.entity{.ts,.js}'],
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
    EventModule,
    ReviewModule,
    ChatRoomModule,
    MessageModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

import { Module } from '@nestjs/common';
import { CommunityAdService } from './community-ad.service';
import { CommunityAdController } from './community-ad.controller';

@Module({
  controllers: [CommunityAdController],
  providers: [CommunityAdService],
})
export class CommunityAdModule {}

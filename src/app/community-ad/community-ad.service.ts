import { Injectable } from '@nestjs/common';
import { CreateCommunityAdDto } from './dto/create-community-ad.dto';
import { UpdateCommunityAdDto } from './dto/update-community-ad.dto';

@Injectable()
export class CommunityAdService {
  create(createCommunityAdDto: CreateCommunityAdDto) {
    return 'This action adds a new communityAd';
  }

  findAll() {
    return `This action returns all communityAd`;
  }

  findOne(id: number) {
    return `This action returns a #${id} communityAd`;
  }

  update(id: number, updateCommunityAdDto: UpdateCommunityAdDto) {
    return `This action updates a #${id} communityAd`;
  }

  remove(id: number) {
    return `This action removes a #${id} communityAd`;
  }
}

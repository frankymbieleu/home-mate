import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CommunityAdService } from './community-ad.service';
import { CreateCommunityAdDto } from './dto/create-community-ad.dto';
import { UpdateCommunityAdDto } from './dto/update-community-ad.dto';

@Controller('community-ad')
export class CommunityAdController {
  constructor(private readonly communityAdService: CommunityAdService) {}

  @Post()
  create(@Body() createCommunityAdDto: CreateCommunityAdDto) {
    return this.communityAdService.create(createCommunityAdDto);
  }

  @Get()
  findAll() {
    return this.communityAdService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.communityAdService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCommunityAdDto: UpdateCommunityAdDto) {
    return this.communityAdService.update(+id, updateCommunityAdDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.communityAdService.remove(+id);
  }
}

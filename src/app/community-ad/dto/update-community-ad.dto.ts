import { PartialType } from '@nestjs/mapped-types';
import { CreateCommunityAdDto } from './create-community-ad.dto';

export class UpdateCommunityAdDto extends PartialType(CreateCommunityAdDto) {}

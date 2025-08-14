import { CommunityAdService } from './community-ad.service';
import { CreateCommunityAdDto } from './dto/create-community-ad.dto';
import { UpdateCommunityAdDto } from './dto/update-community-ad.dto';
export declare class CommunityAdController {
    private readonly communityAdService;
    constructor(communityAdService: CommunityAdService);
    create(createCommunityAdDto: CreateCommunityAdDto): string;
    findAll(): string;
    findOne(id: string): string;
    update(id: string, updateCommunityAdDto: UpdateCommunityAdDto): string;
    remove(id: string): string;
}

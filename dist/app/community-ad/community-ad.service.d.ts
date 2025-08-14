import { CreateCommunityAdDto } from './dto/create-community-ad.dto';
import { UpdateCommunityAdDto } from './dto/update-community-ad.dto';
export declare class CommunityAdService {
    create(createCommunityAdDto: CreateCommunityAdDto): string;
    findAll(): string;
    findOne(id: number): string;
    update(id: number, updateCommunityAdDto: UpdateCommunityAdDto): string;
    remove(id: number): string;
}

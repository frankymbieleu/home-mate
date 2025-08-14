import { AbstractEntity } from 'src/core/entities/abstract.entity';
import { Property } from '../property/entities/property.entity';
import { RentalContract } from '../rental-contract/entities/rental-contract.entity';
import { Payment } from '../payment/entities/payment.entity';
import { CommunityAd } from '../community-ad/entities/community-ad.entity';
import { Review } from '../review/entities/review.entity';
import { ChatRoom } from '../chat-room/entities/chat-room.entity';
import { Event } from '../event/entities/event.entity';
export declare class User extends AbstractEntity {
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
    password: string;
    role: string;
    properties: Property[];
    rentalContracts: RentalContract[];
    payments: Payment[];
    communityAds: CommunityAd[];
    events: Event[];
    reviews: Review[];
    chatRooms: ChatRoom[];
}

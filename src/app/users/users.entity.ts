 
import { AbstractEntity } from 'src/core/entities/abstract.entity';
import { Entity, Column, OneToMany, ManyToMany } from 'typeorm';
import { Property } from '../property/entities/property.entity';
import { RentalContract } from '../rental-contract/entities/rental-contract.entity';
import { Payment } from '../payment/entities/payment.entity';
import { CommunityAd } from '../community-ad/entities/community-ad.entity';
import { Review } from '../review/entities/review.entity';
import { ChatRoom } from '../chat-room/entities/chat-room.entity';
import { Event } from '../event/entities/event.entity';


@Entity()
export class User extends AbstractEntity {
 
  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ unique: true })
  email: string;

  @Column()
  phoneNumber: string;
  
  @Column()
  password: string;

  @Column({ default: 'tenant' }) // 'tenant' or 'landlord'
  role: string;

  @OneToMany(() => Property, (property) => property.owner)
  properties: Property[];

  @OneToMany(() => RentalContract, (contract) => contract.tenant)
  rentalContracts: RentalContract[];

  @OneToMany(() => Payment, (payment) => payment.tenant)
  payments: Payment[];

  @OneToMany(() => CommunityAd, (ad) => ad.creator)
  communityAds: CommunityAd[];

  @OneToMany(() => Event, (event) => event.creator)
  events: Event[];

  @OneToMany(() => Review, (review) => review.reviewer)
  reviews: Review[];

  @ManyToMany(() => ChatRoom, (chatRoom) => chatRoom.participants)
  chatRooms: ChatRoom[];
}

import { User } from 'src/app/users/users.entity';
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
 

@Entity()
export class CommunityAd {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, (user) => user.communityAds)
  creator: User;

  @Column()
  title: string;

  @Column('text')
  content: string;

  @Column()
  postedDate: Date;
}

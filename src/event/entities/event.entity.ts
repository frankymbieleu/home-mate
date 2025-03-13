import { User } from 'src/app/users/users.entity';
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
 
@Entity()
export class Event {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, (user) => user.events)
  creator: User;

  @Column()
  title: string;

  @Column('text')
  description: string;

  @Column()
  eventDate: Date;
}

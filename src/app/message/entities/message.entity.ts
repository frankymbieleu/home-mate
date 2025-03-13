import { ChatRoom } from 'src/app/chat-room/entities/chat-room.entity';
import { User } from 'src/app/users/users.entity';
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';


@Entity()
export class Message {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => ChatRoom, (chatRoom) => chatRoom.messages, { onDelete: 'CASCADE' })
  chatRoom: ChatRoom;

  @ManyToOne(() => User, { eager: true })
  sender: User;

  @Column('text')
  content: string;

  @Column({ default: () => 'CURRENT_TIMESTAMP' })
  sentAt: Date;

  @Column({ nullable: true })
  readAt: Date | null; // Null si le message n'est pas encore lu
}

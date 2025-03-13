import { Entity, PrimaryGeneratedColumn, Column, ManyToMany, JoinTable, OneToMany } from 'typeorm';
 import { Message } from 'src/app/message/entities/message.entity';
import { User } from 'src/app/users/users.entity';


@Entity()
export class ChatRoom {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  name: string; // Nom du chat (ex. : "Groupe Locataires" ou "Discussion privée")

  @ManyToMany(() => User, (user) => user.chatRooms)
  @JoinTable()
  participants: User[];

  @OneToMany(() => Message, (message) => message.chatRoom)
  messages: Message[];
}

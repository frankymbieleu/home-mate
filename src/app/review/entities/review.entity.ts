import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from 'src/app/users/users.entity';
@Entity()
export class Review {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, (user) => user.reviews)
  reviewer: User;

  @Column()
  rating: number; // Between 1 and 5

  @Column('text')
  comment: string;
}

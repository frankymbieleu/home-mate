import { User } from 'src/app/users/users.entity';
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
 
@Entity()
export class Payment {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, (user) => user.payments)
  tenant: User;

  @Column()
  amount: number;

  @Column()
  paymentDate: Date;

  @Column({ default: 'pending' }) // 'pending', 'completed'
  status: string;
}

import { Property } from 'src/app/property/entities/property.entity';
import { User } from 'src/app/users/users.entity';
 import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
 

@Entity()
export class RentalContract {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, (user) => user.rentalContracts)
  tenant: User;

  @ManyToOne(() => Property, (property) => property.rentalContracts)
  property: Property;

  @Column()
  startDate: Date;

  @Column()
  endDate: Date;

  @Column()
  rentAmount: number;
}

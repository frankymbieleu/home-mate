import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from 'src/app/users/users.entity';
import { Property } from 'src/app/property/entities/property.entity';
 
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

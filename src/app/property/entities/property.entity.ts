import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { User } from 'src/app/users/users.entity';
import { RentalContract } from 'src/app/rental-contract/entities/rental-contract.entity';
import { MaintenanceRequest } from 'src/app/maintenance-request/entities/maintenance-request.entity';
import { PropertyListing } from 'src/app/property-listing/entities/property-listing.entity';

@Entity()
export class Property {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  type: string;

  @Column()
  address: string;

  @Column('text')
  description: string;

  @Column()
  price: number;

  @Column({ default: 'available' }) // 'available', 'occupied', 'under maintenance'
  status: string;

  @ManyToOne(() => User, (user) => user.properties, { eager: true })
  owner: User;

  @OneToMany(() => RentalContract, (contract) => contract.property)
  rentalContracts: RentalContract[];

  @OneToMany(() => MaintenanceRequest, (request) => request.property)
  maintenanceRequests: MaintenanceRequest[];

  @OneToMany(() => PropertyListing, (listing) => listing.property)
  listings: PropertyListing[];
}

 import { Property } from 'src/app/property/entities/property.entity';
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';


@Entity()
export class MaintenanceRequest {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Property, (property) => property.maintenanceRequests)
  property: Property;

  @Column('text')
  description: string;

  @Column({ default: 'pending' }) // 'pending', 'in progress', 'completed'
  status: string;
}

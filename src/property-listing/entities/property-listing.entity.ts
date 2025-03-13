 import { Property } from 'src/app/property/entities/property.entity';
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';


@Entity()
export class PropertyListing {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Property, (property) => property.listings)
  property: Property;

  @Column()
  title: string;

  @Column('text')
  description: string;

  @Column()
  price: number;

  @Column()
  postedDate: Date;
}

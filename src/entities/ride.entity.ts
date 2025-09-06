import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity()
export class Ride {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ nullable: true })
  passengerId: string;

  @Column({ nullable: true })
  driverId: string;

  @Column({ default: 'SEARCHING' })
  status: string;

  @Column({ type: 'json', nullable: true })
  pickup: any;

  @Column({ type: 'json', nullable: true })
  dropoff: any;

  @Column({ type: 'float', nullable: true })
  distanceKm: number;

  @Column({ type: 'float', nullable: true })
  price: number;

  @CreateDateColumn()
  createdAt: Date;
}

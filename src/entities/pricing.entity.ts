import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class PricingRule {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  city: string;

  @Column({ type: 'float', default: 2 })
  base: number;

  @Column({ type: 'float', default: 1.2 })
  per_km: number;

  @Column({ type: 'float', default: 0.3 })
  per_min: number;

  @Column({ type: 'float', default: 4 })
  min_fare: number;
}

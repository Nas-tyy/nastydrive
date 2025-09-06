import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Rating {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  rideId: string;

  @Column()
  authorId: string;

  @Column()
  targetId: string;

  @Column({ type: 'int' })
  score: number;

  @Column({ nullable: true })
  comment: string;
}

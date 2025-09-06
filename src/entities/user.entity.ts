import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true, nullable: true })
  phone: string;

  @Column({ nullable: true })
  passwordHash: string;

  @Column({ default: 'PASSENGER' })
  role: 'PASSENGER' | 'DRIVER' | 'ADMIN';

  @CreateDateColumn()
  createdAt: Date;
}

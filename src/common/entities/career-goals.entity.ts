import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
import { NamedEntity } from '../interfaces/interfaces';

@Entity('career_goals')
export class CareerGoal implements NamedEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  name: string;
}

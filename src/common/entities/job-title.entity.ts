import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
import { NamedEntity } from '../interfaces/interfaces';

@Entity('job_titles')
export class JobTitle implements NamedEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  name: string;
}

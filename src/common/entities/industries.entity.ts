import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
import { NamedEntity } from '../interfaces/interfaces';

@Entity('industries')
export class Industry implements NamedEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  name: string;
}

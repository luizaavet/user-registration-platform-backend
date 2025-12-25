import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
import { NamedEntity } from '../interfaces/interfaces';
import { ApiProperty } from '@nestjs/swagger';

@Entity('career_goals')
export class CareerGoal implements NamedEntity {
  @ApiProperty({
    example: '8d713ad0-e122-4f85-b8b1-8a1c12b34181',
    description: 'Unique identifier',
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({
    example: 'Frontend Developer',
    description: 'Career goal name',
  })
  @Column({ unique: true })
  name: string;
}

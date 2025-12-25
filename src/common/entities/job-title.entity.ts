import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
import { NamedEntity } from '../interfaces/interfaces';
import { ApiProperty } from '@nestjs/swagger';

@Entity('job_titles')
export class JobTitle implements NamedEntity {
  @ApiProperty({
    example: '8d713ad0-e122-4f85-b8b1-8a1c12b34181',
    description: 'Unique identifier',
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ example: 'Backend Developer', description: 'Job title name' })
  @Column({ unique: true })
  name: string;
}

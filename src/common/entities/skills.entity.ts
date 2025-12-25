import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { NamedEntity } from '../interfaces/interfaces';
import { ApiProperty } from '@nestjs/swagger';

@Entity('skills')
export class Skills implements NamedEntity {
  @ApiProperty({
    example: '8d713ad0-e122-4f85-b8b1-8a1c12b34181',
    description: 'Unique identifier',
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ example: 'TypeScript', description: 'Skill name' })
  @Column({ unique: true })
  name: string;
}

import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { NamedEntity } from '../interfaces/interfaces';
import { ApiProperty } from '@nestjs/swagger';

@Entity('time_zones')
export class TimeZone implements NamedEntity {
  @ApiProperty({
    example: '8d713ad0-e122-4f85-b8b1-8a1c12b34181',
    description: 'Unique identifier',
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ example: 'GMT+4', description: 'Time zone name' })
  @Column({ unique: true })
  name: string;
}

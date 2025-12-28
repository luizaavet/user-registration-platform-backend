import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import {
  EducationLevel,
  Gender,
  NewsletterSubscription,
  PreferredCompanySize,
} from '../enums/enums';
import type { Language, EmploymentPeriod } from '../interfaces/interfaces';
import { ApiProperty } from '@nestjs/swagger';

@Entity({ name: 'registration' })
export class Registration {
  @ApiProperty({
    example: '8d713ad0-e122-4f85-b8b1-8a1c12b34181',
    description: 'Unique identifier',
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ example: 'Name', description: 'First name' })
  @Column({ type: 'varchar', length: 50 })
  first_name: string;

  @ApiProperty({ example: 'SUrename', description: 'Last name' })
  @Column({ type: 'varchar', length: 50 })
  last_name: string;

  @ApiProperty({
    example: 'l.avetisyan7777@gmail.com',
    description: 'Email address',
  })
  @Column({ type: 'varchar', length: 255, unique: true })
  email: string;

  @ApiProperty({ example: '+37412345678', description: 'Phone number' })
  @Column({ type: 'varchar', length: 20 })
  phone_number: string;

  @ApiProperty({ example: '1990-01-01', description: 'Date of birth' })
  @Column({ type: 'date' })
  date_of_birth: Date;

  @ApiProperty({ enum: Gender, description: 'Gender of the user' })
  @Column({
    type: 'enum',
    enum: Gender,
  })
  gender: Gender;

  @ApiProperty({
    example:
      'https://photographylife.com/wp-content/uploads/2023/05/Nikon-Z8-Official-Samples-00002.jpg',
    description: 'Profile avatar URL',
    nullable: true,
  })
  @Column({ type: 'text', nullable: true })
  profile_avatar: string | null;

  @ApiProperty({
    example: 'Software engineer with 2 years experience',
    description: 'Short bio',
    nullable: true,
  })
  @Column({ type: 'text', nullable: true })
  bio: string;

  @ApiProperty({
    example: 'Fullstack Developer',
    description: 'Current job title',
    nullable: true,
  })
  @Column({ type: 'varchar', nullable: true })
  current_job_title: string;

  @ApiProperty({ example: 'Software', description: 'Industry', nullable: true })
  @Column({ type: 'varchar', nullable: true })
  industry: string;

  @ApiProperty({
    example: 2,
    description: 'Years of experience',
    nullable: true,
  })
  @Column({ type: 'int', nullable: true })
  years_of_experience: number;

  @ApiProperty({
    example: { start: '2024-01-01', end: '2025-01-01' },
    description: 'Employment period',
    nullable: true,
  })
  @Column({ type: 'jsonb', nullable: true })
  employment_period: EmploymentPeriod | null;

  @ApiProperty({
    enum: EducationLevel,
    description: 'Education level',
    nullable: true,
  })
  @Column({
    type: 'enum',
    enum: EducationLevel,
    nullable: true,
  })
  education_level: EducationLevel;

  @ApiProperty({
    example: ['JavaScript', 'TypeScript'],
    description: 'Skills',
    nullable: true,
    type: [String],
  })
  @Column({ type: 'jsonb', nullable: true })
  skills: string[];

  @ApiProperty({
    example: 'https://linkedin.com/in/namesurename',
    description: 'LinkedIn URL',
    nullable: true,
  })
  @Column({ type: 'varchar', nullable: true })
  linked_in_URL: string;

  @ApiProperty({
    example: ['Career goal 1', 'Career goal 2'],
    description: 'Career goals',
    nullable: true,
    type: [String],
  })
  @Column({ type: 'jsonb', nullable: true })
  career_goals: string[];

  @ApiProperty({
    enum: PreferredCompanySize,
    description: 'Preferred company size',
    isArray: true,
    nullable: true,
  })
  @Column({
    type: 'enum',
    enum: PreferredCompanySize,
    array: true,
    nullable: true,
  })
  preferred_company_size: PreferredCompanySize[];

  @ApiProperty({ example: '2024-01-01', description: 'Availability date' })
  @Column({ type: 'date' })
  availability_date: Date;

  @ApiProperty({ example: 'GMT+4', description: 'Time zone' })
  @Column({ type: 'varchar', length: 50 })
  time_zone: string;

  @ApiProperty({
    example: [{ language: 'English', level: 'Fluent' }],
    description: 'Languages',
    nullable: true,
    type: [Object],
  })
  @Column({ type: 'jsonb', nullable: true })
  languages: Language[];

  @ApiProperty({ example: true, description: 'Accepted terms' })
  @Column({ default: false })
  is_terms_accepted: boolean;

  @ApiProperty({ example: true, description: 'Accepted privacy policy' })
  @Column({ default: false })
  is_privacy_policy_accepted: boolean;

  @ApiProperty({
    enum: NewsletterSubscription,
    description: 'Newsletter subscriptions',
    isArray: true,
    default: [NewsletterSubscription.ALL_OFF],
  })
  @Column({
    type: 'enum',
    enum: NewsletterSubscription,
    array: true,
    default: [NewsletterSubscription.ALL_OFF],
  })
  newsletter_subscription: NewsletterSubscription[];

  @ApiProperty({
    example: '2024-01-01T00:00:00Z',
    description: 'Created timestamp',
  })
  @CreateDateColumn()
  created_at: Date;

  @ApiProperty({
    example: '2024-01-01T00:00:00Z',
    description: 'Updated timestamp',
  })
  @UpdateDateColumn()
  updated_at: Date;
}

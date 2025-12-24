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

@Entity({ name: 'user' })
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 50 })
  first_name: string;

  @Column({ type: 'varchar', length: 50 })
  last_name: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  email: string;

  @Column({ type: 'varchar', length: 20 })
  phone_number: string;

  @Column({ type: 'date' })
  date_of_birth: Date;

  @Column({
    type: 'enum',
    enum: Gender,
  })
  gender: Gender;

  @Column({ type: 'varchar', nullable: true })
  profile_avatar: string;

  @Column({ type: 'text', nullable: true })
  bio: string;

  @Column({ type: 'varchar', nullable: true })
  current_job_title: string;

  @Column({ type: 'varchar', nullable: true })
  industry: string;

  @Column({ type: 'int', nullable: true })
  years_of_experience: number;

  @Column({ type: 'jsonb', nullable: true })
  employment_period: EmploymentPeriod;

  @Column({
    type: 'enum',
    enum: EducationLevel,
    nullable: true,
  })
  education_level: EducationLevel;

  @Column({ type: 'jsonb', nullable: true })
  skills: string[];

  @Column({ type: 'varchar', nullable: true })
  linked_in_URL: string;

  @Column({ type: 'jsonb', nullable: true })
  career_goals: string[];

  @Column({
    type: 'enum',
    enum: PreferredCompanySize,
    array: true,
    nullable: true,
  })
  preferred_company_size: PreferredCompanySize[];

  @Column({ type: 'date' })
  availability_date: Date;

  @Column({ type: 'varchar', length: 50 })
  time_zone: string;

  @Column({ type: 'jsonb', nullable: true })
  languages: Language[];

  @Column({ default: false })
  is_terms_accepted: boolean;

  @Column({ default: false })
  is_privacy_policy_accepted: boolean;

  @Column({
    type: 'enum',
    enum: NewsletterSubscription,
    array: true,
    default: [NewsletterSubscription.ALL_OFF],
  })
  newsletter_subscription: NewsletterSubscription[];

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

import { ApiProperty } from '@nestjs/swagger';
import {
  IsArray,
  IsBoolean,
  IsDateString,
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  MaxLength,
  IsUrl,
  ArrayMinSize,
  ValidateIf,
  ValidateNested,
} from 'class-validator';
import {
  EducationLevel,
  Gender,
  NewsletterSubscription,
  PreferredCompanySize,
} from '../enums/enums';
import type { EmploymentPeriod } from '../interfaces/interfaces';
import { IsImageDataUrlOrHttpsUrl } from '../custom-validation/avatar-validation';
import { Type } from 'class-transformer';

class LanguageDto {
  @ApiProperty({ example: 'English' })
  @IsString()
  language: string;

  @ApiProperty({ example: 'fluent' })
  @IsString()
  proficiency: 'basic' | 'intermediate' | 'fluent' | 'native';
}

export class RegisterUserInputDto {
  @ApiProperty({ example: 'John', description: 'First name' })
  @IsString()
  @Length(2, 50, { message: 'First name must be 2-50 characters' })
  first_name: string;

  @ApiProperty({ example: 'Doe', description: 'Last name' })
  @IsString()
  @Length(2, 50, { message: 'Last name must be 2-50 characters' })
  last_name: string;

  @ApiProperty({
    example: 'john.doe@example.com',
    description: 'Email address',
  })
  @IsEmail({}, { message: 'Invalid email format' })
  email: string;

  @ApiProperty({ example: '+37498000000', description: 'Phone number' })
  @IsString()
  phone_number: string;

  @ApiProperty({ example: '1990-01-01', description: 'Date of birth' })
  @IsDateString({}, { message: 'Invalid date format' })
  date_of_birth: string;

  @ApiProperty({ enum: Gender, description: 'Gender' })
  @IsEnum(Gender, { message: 'Please select a gender' })
  gender: Gender;

  @IsOptional()
  @ValidateIf((o) => o.profile_avatar !== null)
  @IsString()
  @IsImageDataUrlOrHttpsUrl({
    message: 'Avatar must be a base64 image or HTTPS URL',
  })
  profile_avatar?: string | null;

  @ApiProperty({
    example: 'Software engineer',
    description: 'Bio',
    nullable: true,
  })
  @IsOptional()
  @MaxLength(500, { message: 'Bio cannot exceed 500 characters' })
  bio?: string;

  @ApiProperty({
    example: 'Fullstack Developer',
    description: 'Current job title',
  })
  @IsString()
  @IsNotEmpty({ message: 'Job title is required' })
  current_job_title: string;

  @ApiProperty({ example: 'Software', description: 'Industry' })
  @IsString()
  @IsNotEmpty({ message: 'Industry is required' })
  industry: string;

  @ApiProperty({
    example: 5,
    description: 'Years of experience',
    nullable: true,
  })
  @IsOptional()
  years_of_experience?: number;

  @ApiProperty({
    example: { start: '2024-01-01', end: '2025-01-01' },
    description: 'Employment period',
    nullable: true,
  })
  @IsOptional()
  employment_period?: EmploymentPeriod;

  @ApiProperty({ enum: EducationLevel, description: 'Education level' })
  @IsEnum(EducationLevel, { message: 'Please select your education level' })
  education_level: EducationLevel;

  @ApiProperty({
    example: ['JavaScript', 'TypeScript'],
    description: 'Skills',
    nullable: true,
    type: [String],
  })
  @IsOptional()
  @IsArray()
  skills?: string[];

  @ApiProperty({
    example: 'https://linkedin.com/in/johndoe',
    description: 'LinkedIn URL',
    nullable: true,
  })
  @IsOptional()
  @IsUrl({}, { message: 'Please enter a valid LinkedIn profile URL' })
  linked_in_URL?: string;

  @ApiProperty({
    example: ['Career goal 1'],
    description: 'Career goals',
    isArray: true,
  })
  @IsArray()
  career_goals: string[];

  @ApiProperty({
    enum: PreferredCompanySize,
    isArray: true,
    description: 'Preferred company size',
  })
  @IsArray()
  @ArrayMinSize(1, { message: 'Select at least one company size' })
  preferred_company_size: PreferredCompanySize[];

  @ApiProperty({ example: '2024-01-01', description: 'Availability date' })
  @IsDateString({}, { message: 'Invalid date format' })
  availability_date: string;

  @ApiProperty({ example: 'GMT+4', description: 'Time zone' })
  @IsString()
  @IsNotEmpty({ message: 'Time zone is required' })
  time_zone: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => LanguageDto)
  languages: LanguageDto[];

  @ApiProperty({
    enum: NewsletterSubscription,
    isArray: true,
    description: 'Newsletter subscriptions',
    nullable: true,
  })
  @IsOptional()
  newsletter_subscription?: NewsletterSubscription[];

  @ApiProperty({ example: true, description: 'Accept terms' })
  @IsBoolean()
  is_terms_accepted: boolean;

  @ApiProperty({ example: true, description: 'Accept privacy policy' })
  @IsBoolean()
  is_privacy_policy_accepted: boolean;
}

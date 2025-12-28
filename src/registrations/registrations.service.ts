import {
  ConflictException,
  HttpException,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { RegisterUserInputDto } from 'src/common/dtos/register-user-input.dto';
import { Registration } from 'src/common/entities/registration.entity';
import { Repository } from 'typeorm';

@Injectable()
export class RegistrationsService {
  private readonly logger = new Logger(RegistrationsService.name);
  constructor(
    @InjectRepository(Registration)
    private readonly registrationRepo: Repository<Registration>,
  ) {}

  async registerUser(registerUserInput: RegisterUserInputDto) {
    this.logger.log('Registration of new user is starting!');

    try {
      const email = registerUserInput.email.trim().toLowerCase();

      const registeredUser = await this.registrationRepo.findOne({
        where: {
          email,
        },
      });

      if (registeredUser) {
        this.logger.log(`Registration with email: ${email} already exists!`);
        throw new ConflictException(
          `Registration with email ${email} already exists`,
        );
      }

      const newRegistration = {
        first_name: registerUserInput.first_name,
        last_name: registerUserInput.last_name,
        email: registerUserInput.email,
        phone_number: registerUserInput.phone_number,
        date_of_birth: registerUserInput.date_of_birth,
        gender: registerUserInput.gender,
        profile_avatar: registerUserInput.profile_avatar ?? '',
        bio: registerUserInput.bio ?? '',
        current_job_title: registerUserInput.current_job_title,
        industry: registerUserInput.industry,
        years_of_experience: registerUserInput.years_of_experience ?? 0,
        employment_period: registerUserInput.employment_period ?? null,
        education_level: registerUserInput.education_level,
        skills: registerUserInput.skills ?? [],
        linked_in_URL: registerUserInput.linked_in_URL ?? '',
        career_goals: registerUserInput.career_goals,
        preferred_company_size: registerUserInput.preferred_company_size,
        availability_date: registerUserInput.availability_date,
        time_zone: registerUserInput.time_zone,
        languages: registerUserInput.languages ?? [],
        is_terms_accepted: registerUserInput.is_terms_accepted,
        is_privacy_policy_accepted:
          registerUserInput.is_privacy_policy_accepted,
        newsletter_subscription:
          registerUserInput.newsletter_subscription ?? [],
      };

      const savedData = await this.registrationRepo.save(newRegistration);
      this.logger.log('Languages DB → ' + JSON.stringify(savedData));

      return {
        newRegistration,
        statusCode: 201,
        message: 'User registered successfully',
      };
    } catch (error) {
      this.logger.error('Registration failed', error.stack);

      if (error instanceof HttpException) {
        throw error;
      }

      throw new InternalServerErrorException('Failed to register user');
    }
  }

  async getRegistrationByUserId(userId: string) {
    const registration = await this.registrationRepo.findOne({
      where: { id: userId },
    });

    console.log('registrationregistration', registration);

    if (!registration) {
      this.logger.warn(`User with ID ${userId} not found`);
      throw new NotFoundException(`User with ID ${userId} not found`);
    }

    return registration;
  }
}

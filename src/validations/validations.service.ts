import {
  BadRequestException,
  ConflictException,
  Injectable,
  Logger,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateCarRentalDto } from 'src/common/dtos/validate-email-input.dto';
import { Registration } from 'src/common/entities/registration.entity';
import { isValidEmail } from 'src/common/helper-functions/email-validation';
import { Repository } from 'typeorm';

@Injectable()
export class ValidationsService {
  private readonly logger = new Logger(ValidationsService.name);
  constructor(
    @InjectRepository(Registration)
    private readonly registrationRepo: Repository<Registration>,
  ) {}

  async validateEmail(emailValidationInput: CreateCarRentalDto) {
    this.logger.log('Starting email validation');
    const email = emailValidationInput.email.trim().toLowerCase();

    if (!isValidEmail(email)) {
      this.logger.log(`Invalid email: ${email}`);
      throw new BadRequestException('Invalid email format');
    }

    const user: Registration | null = await this.registrationRepo.findOne({
      where: {
        email,
      },
    });

    if (user) {
      this.logger.warn(`Email already registered: ${email}`);
      throw new ConflictException('This email is already registered');
    }

    return {
      available: true,
      message: 'Email is available',
    };
  }
}

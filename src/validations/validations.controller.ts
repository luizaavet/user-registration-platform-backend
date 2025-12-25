import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { ValidationsService } from './validations.service';
import { CreateCarRentalDto } from 'src/common/dtos/validate-email-input.dto';
import {
  ApiBadRequestResponse,
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('Validate')
@Controller('validate')
export class ValidationsController {
  constructor(private readonly validationsService: ValidationsService) {}

  @Post('email')
  @HttpCode(200)
  @ApiOperation({ summary: 'Email Validation' })
  @ApiBody({ type: CreateCarRentalDto })
  @ApiResponse({
    status: 200,
    description: 'Email is available',
    schema: {
      example: {
        available: true,
        message: 'Email is available',
      },
    },
  })
  @ApiBadRequestResponse({
    description: 'Invalid email format',
    schema: {
      example: {
        statusCode: 400,
        message: ['email must be an email'],
        error: 'Bad Request',
      },
    },
  })
  validateEmail(@Body() dto: CreateCarRentalDto) {
    return this.validationsService.validateEmail(dto);
  }
}

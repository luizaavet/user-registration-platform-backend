import { Body, Controller, Get, HttpCode, Param, Post } from '@nestjs/common';
import { RegistrationsService } from './registrations.service';
import {
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { RegisterUserInputDto } from 'src/common/dtos/register-user-input.dto';

@ApiTags('Registrations')
@Controller('registrations')
export class RegistrationsController {
  constructor(private readonly registrationService: RegistrationsService) {}

  @Post()
  @HttpCode(201)
  @ApiOperation({ summary: 'New User Registration' })
  @ApiBody({ type: RegisterUserInputDto })
  registerUser(@Body() registerUserInput: RegisterUserInputDto) {
    return this.registrationService.registerUser(registerUserInput);
  }

  @Get(':userId')
  @HttpCode(200)
  @ApiOperation({ summary: 'Get Registered User Data based on user ID' })
  @ApiParam({ name: 'userId', description: 'Unique user ID' })
  @ApiResponse({ status: 200, description: 'User found' })
  @ApiResponse({ status: 404, description: 'User not found' })
  getRegisteredUserDataByID(@Param('userId') userId: string) {
    return this.registrationService.getRegistrationByUserId(userId);
  }
}

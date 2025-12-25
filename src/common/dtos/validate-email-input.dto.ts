import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString } from 'class-validator';

export class CreateCarRentalDto {
  @ApiProperty({
    example: 'l.avetisyan7777@gmail.com',
    description: 'Email address to validate',
    format: 'email',
  })
  @IsString()
  @IsEmail()
  email: string;
}

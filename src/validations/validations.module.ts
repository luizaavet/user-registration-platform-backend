import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Registration } from 'src/common/entities/registration.entity';
import { ValidationsService } from './validations.service';
import { ValidationsController } from './validations.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Registration])],
  providers: [ValidationsService],
  controllers: [ValidationsController],
})
export class ValidationsModule {}

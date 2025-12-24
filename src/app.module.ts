import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { typeOrmConfig } from './config/typeorm.config';
import { ConfigModule } from '@nestjs/config';
import { RegistrationsController } from './registrations/registrations.controller';
import { RegistrationsService } from './registrations/registrations.service';
import { RegistrationsModule } from './registrations/registrations.module';
import { ValidationsController } from './validations/validations.controller';
import { ValidationsService } from './validations/validations.service';
import { ValidationsModule } from './validations/validations.module';
import { ReferenceController } from './reference/reference.controller';
import { ReferenceService } from './reference/reference.service';
import { ReferenceModule } from './reference/reference.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot(typeOrmConfig),
    RegistrationsModule,
    ValidationsModule,
    ReferenceModule,
  ],
  controllers: [
    AppController,
    RegistrationsController,
    ValidationsController,
    ReferenceController,
  ],
  providers: [
    AppService,
    RegistrationsService,
    ValidationsService,
    ReferenceService,
  ],
})
export class AppModule {}

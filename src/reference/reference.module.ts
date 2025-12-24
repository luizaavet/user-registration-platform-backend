import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CareerGoal } from 'src/common/entities/career-goals.entity';
import { Industry } from 'src/common/entities/industries.entity';
import { JobTitle } from 'src/common/entities/job-title.entity';
import { Skills } from 'src/common/entities/skills.entity';
import { TimeZone } from 'src/common/entities/time-zone.entity';
import { ReferenceService } from './reference.service';
import { ReferenceController } from './reference.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      CareerGoal,
      Industry,
      JobTitle,
      Skills,
      TimeZone,
    ]),
  ],
  providers: [ReferenceService],
  controllers: [ReferenceController],
})
export class ReferenceModule {}

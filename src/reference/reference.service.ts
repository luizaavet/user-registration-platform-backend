import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CareerGoal } from 'src/common/entities/career-goals.entity';
import { Industry } from 'src/common/entities/industries.entity';
import { JobTitle } from 'src/common/entities/job-title.entity';
import { Skills } from 'src/common/entities/skills.entity';
import { TimeZone } from 'src/common/entities/time-zone.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ReferenceService {
  private readonly logger = new Logger(ReferenceService.name);
  constructor(
    @InjectRepository(CareerGoal)
    private readonly careerGoalsRepo: Repository<CareerGoal>,
    @InjectRepository(Industry)
    private readonly industryRepo: Repository<Industry>,
    @InjectRepository(JobTitle)
    private readonly jobTitleRepo: Repository<JobTitle>,
    @InjectRepository(Skills)
    private readonly skillsRepo: Repository<Skills>,
    @InjectRepository(TimeZone)
    private readonly timeZoneRepo: Repository<TimeZone>,
  ) {}

  async getJobTitlesList() {
    this.logger.log('Fetching job titles');

    const list = await this.jobTitleRepo.find({ order: { name: 'ASC' } });

    if (!list || list.length === 0) {
      this.logger.log('No job titles found');
      throw new NotFoundException('No job titles available');
    }

    return list;
  }

  async getIndustriesList() {
    this.logger.log('Fetching industries');
    const list = await this.industryRepo.find({ order: { name: 'ASC' } });

    if (!list || list.length === 0) {
      this.logger.log('No industries found');
      throw new NotFoundException('No industries available');
    }

    return list;
  }

  async getSkillsList() {
    this.logger.log('Fetching skills');
    const list = await this.skillsRepo.find({ order: { name: 'ASC' } });

    if (!list || list.length === 0) {
      this.logger.log('No skills found');
      throw new NotFoundException('No skills available');
    }

    return list;
  }

  async getCareerGoalsList() {
    this.logger.log('Fetching career goals');
    const list = await this.careerGoalsRepo.find({ order: { name: 'ASC' } });

    if (!list || list.length === 0) {
      this.logger.log('No career goals found');
      throw new NotFoundException('No career goals available');
    }

    return list;
  }

  async getTimeZonesList() {
    this.logger.log('Fetching timezones');
    const list = await this.timeZoneRepo.find({ order: { name: 'ASC' } });

    if (!list || list.length === 0) {
      this.logger.log('No timezone found');
      throw new NotFoundException('No timezone available');
    }
    return list;
  }
}

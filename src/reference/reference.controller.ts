import { Controller, Get, BadRequestException } from '@nestjs/common';
import { ReferenceService } from './reference.service';

@Controller('reference')
export class ReferenceController {
  constructor(private readonly referenceService: ReferenceService) {}

  @Get('job-titles')
  async getJobTitles() {
    try {
      const data = await this.referenceService.getJobTitlesList();
      return { message: 'Job titles fetched successfully', data };
    } catch (error) {
      throw new BadRequestException({
        message: 'Failed to fetch job titles',
        error: error.message,
      });
    }
  }

  @Get('industries')
  async getIndustries() {
    try {
      const data = await this.referenceService.getIndustriesList();
      return { message: 'Industries fetched successfully', data };
    } catch (error) {
      throw new BadRequestException({
        message: 'Failed to fetch industries',
        error: error.message,
      });
    }
  }

  @Get('skills')
  async getSkills() {
    try {
      const data = await this.referenceService.getSkillsList();
      return { message: 'Skills fetched successfully', data };
    } catch (error) {
      throw new BadRequestException({
        message: 'Failed to fetch skills',
        error: error.message,
      });
    }
  }

  @Get('career-goals')
  async getCareerGoals() {
    try {
      const data = await this.referenceService.getCareerGoalsList();
      return { message: 'Career goals fetched successfully', data };
    } catch (error) {
      throw new BadRequestException({
        message: 'Failed to fetch career goals',
        error: error.message,
      });
    }
  }

  @Get('timezones')
  async getTimeZones() {
    try {
      const data = await this.referenceService.getTimeZonesList();
      return { message: 'Timezones fetched successfully', data };
    } catch (error) {
      throw new BadRequestException({
        message: 'Failed to fetch timezones',
        error: error.message,
      });
    }
  }
}

import { Controller, Get, BadRequestException } from '@nestjs/common';
import { ReferenceService } from './reference.service';
import {
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { JobTitle } from 'src/common/entities/job-title.entity';
import { Industry } from 'src/common/entities/industries.entity';
import { Skills } from 'src/common/entities/skills.entity';
import { CareerGoal } from 'src/common/entities/career-goals.entity';
import { TimeZone } from 'src/common/entities/time-zone.entity';

@ApiTags('Reference')
@Controller('reference')
export class ReferenceController {
  constructor(private readonly referenceService: ReferenceService) {}

  @ApiOperation({ summary: 'Get list of job titles' })
  @ApiOkResponse({
    description: 'List of job titles',
    type: JobTitle,
    isArray: true,
  })
  @ApiNotFoundResponse({
    description: 'No job titles available',
  })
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

  @ApiOperation({ summary: 'Get list of industries' })
  @ApiOkResponse({
    description: 'List of industries',
    type: Industry,
    isArray: true,
  })
  @ApiNotFoundResponse({
    description: 'No industries available',
  })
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

  @ApiOperation({ summary: 'Get list of skills' })
  @ApiOkResponse({
    description: 'List of skills',
    type: Skills,
    isArray: true,
  })
  @ApiNotFoundResponse({
    description: 'No skills available',
  })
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

  @ApiOperation({ summary: 'Get list of career goals' })
  @ApiOkResponse({
    description: 'List of career goals',
    type: CareerGoal,
    isArray: true,
  })
  @ApiNotFoundResponse({
    description: 'No career goals available',
  })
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

  @ApiOperation({ summary: 'Get list of timezones' })
  @ApiOkResponse({
    description: 'List of timezones',
    type: TimeZone,
    isArray: true,
  })
  @ApiNotFoundResponse({
    description: 'No timezone available',
  })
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

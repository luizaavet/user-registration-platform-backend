import { AppDataSource } from 'src/config/data-source';
import { EntityTarget, DeepPartial } from 'typeorm';
import { CareerGoal } from '../entities/career-goals.entity';
import { Industry } from '../entities/industries.entity';
import { JobTitle } from '../entities/job-title.entity';
import { Skills } from '../entities/skills.entity';
import { TimeZone } from '../entities/time-zone.entity';
import { careerGoals } from './career-goals.data';
import { industries } from './industries.data';
import { jobTitles } from './job-titles.data';
import { skills } from './skills.data';
import { timeZones } from './time-zone.data';
import { NamedEntity } from '../interfaces/interfaces';

async function seedTable<T extends NamedEntity>(
  entity: EntityTarget<T>,
  values: string[],
) {
  const repo = AppDataSource.getRepository<T>(entity);

  const existing = await repo.find();
  const existingNames = new Set(existing.map((e) => e.name));

  const newItems: DeepPartial<T>[] = values
    .filter((name) => !existingNames.has(name))
    .map((name) => ({ name }) as DeepPartial<T>);

  if (newItems.length > 0) {
    await repo.save(newItems);
  }
}

async function runSeeds() {
  await AppDataSource.initialize();

  await seedTable(CareerGoal, careerGoals);
  await seedTable(Industry, industries);
  await seedTable(JobTitle, jobTitles);
  await seedTable(Skills, skills);
  await seedTable(TimeZone, timeZones);

  await AppDataSource.destroy();
}

runSeeds().catch((err) => {
  console.log('Error while seeding the db', err);
  process.exit(1);
});

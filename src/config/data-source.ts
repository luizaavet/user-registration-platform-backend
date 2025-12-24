import { DataSource } from 'typeorm';
import { join } from 'path';
import { dbConfig } from './db.config';

export const AppDataSource = new DataSource({
  ...dbConfig,
  synchronize: false,
  logging: true,

  entities: [join(__dirname, '/../**/*.entity{.ts,.js}')],
  migrations: [join(__dirname, '/migrations/*{.ts,.js}')],
  migrationsTableName: 'migrations',
});

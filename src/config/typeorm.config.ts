import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import * as dotenv from 'dotenv';

dotenv.config();

export const typeOrmConfig: TypeOrmModuleOptions = {
  type: 'mysql',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306', 10),
  username: process.env.DB_USERNAME || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_DATABASE || 'quasar_nestjs_db',
  entities: [__dirname + '/../**/*.entity.ts'],
  synchronize: process.env.APP_ENV !== 'production',
  logging: process.env.APP_ENV === 'development',
  autoLoadEntities: true,
};

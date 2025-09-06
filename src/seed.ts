import 'reflect-metadata';
import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';
dotenv.config();
import { User } from './entities/user.entity';
import { PricingRule } from './entities/pricing.entity';

const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.POSTGRES_HOST || 'localhost',
  port: Number(process.env.POSTGRES_PORT || 5432),
  username: process.env.POSTGRES_USER || 'uber',
  password: process.env.POSTGRES_PASSWORD || 'uber',
  database: process.env.POSTGRES_DB || 'uberdb',
  entities: [User, PricingRule],
  synchronize: true
});

async function seed(){
  await AppDataSource.initialize();
  const uRepo = AppDataSource.getRepository(User);
  const pRepo = AppDataSource.getRepository(PricingRule);
  const existing = await pRepo.findOneBy({ city: 'default' });
  if(!existing){
    const pr = pRepo.create({ city: 'default', base: 2, per_km: 1.2, per_min: 0.3, min_fare: 4 });
    await pRepo.save(pr);
    console.log('Inserted pricing rule');
  } else {
    console.log('Pricing rule exists');
  }
  const u = uRepo.create({ phone: '+33100000001', passwordHash: '$2b$10$abcdefghijklmnopqrstuvwxyz0123456789ab' });
  await uRepo.save(u);
  console.log('Inserted sample user (password hash placeholder)');
  process.exit(0);
}

seed().catch(e=>{ console.error(e); process.exit(1); });

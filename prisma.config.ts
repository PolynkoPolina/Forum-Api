import 'dotenv/config';
import { definePrismaConfig } from '@prisma/cli-engine';
import { defineConfig as ormConfig } from '@prisma/orm-postgres/config';
import { CONFIG } from './src/config';

const databaseUrl = CONFIG.databaseUrl

export default definePrismaConfig({
	orm: ormConfig({
		contract: "./src/prisma/contract.prisma",
		output: "./src/prisma",
		db: {
			connection: databaseUrl,
		},
	}),
});
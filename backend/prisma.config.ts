import 'dotenv/config';
import { defineConfig } from '@prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
    seed: 'tsx prisma/seed.ts',
  },
  datasource: {
    // Prisma schema prototyping and client generation use local SQLite.
    // Runtime database selection is handled in src/utils/prisma.ts.
    url: process.env.LOCAL_DATABASE_URL || process.env.DATABASE_URL || 'file:./dev.db',
  },
});

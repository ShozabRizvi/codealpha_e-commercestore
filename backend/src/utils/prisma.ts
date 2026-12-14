import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaLibSql } from '@prisma/adapter-libsql';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const tursoUrl = process.env.TURSO_DATABASE_URL;
const tursoAuthToken = process.env.TURSO_AUTH_TOKEN;

const adapter = tursoUrl
  ? new PrismaLibSql({
      url: tursoUrl,
      authToken: tursoAuthToken,
    })
  : (() => {
      const configuredDatabasePath = process.env.DATABASE_URL?.replace(/^file:/, '');
      const databasePath = path.resolve(process.cwd(), configuredDatabasePath || 'dev.db');
      return new PrismaLibSql({ url: pathToFileURL(databasePath).href });
    })();

export const prisma = new PrismaClient({ adapter });

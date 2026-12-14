import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaLibSql } from '@prisma/adapter-libsql';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const configuredDatabasePath = process.env.DATABASE_URL?.replace(/^file:/, '');
const databasePath = path.resolve(process.cwd(), configuredDatabasePath || 'dev.db');
const databaseUrl = pathToFileURL(databasePath).href;

const adapter = new PrismaLibSql({ url: databaseUrl });

export const prisma = new PrismaClient({ adapter });

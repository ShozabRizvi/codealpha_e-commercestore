import 'dotenv/config'; // Ensure dotenv is loaded before anything else
import { PrismaClient } from '@prisma/client';
import { PrismaLibSql } from '@prisma/adapter-libsql';
import path from 'path';
import url from 'url';

// Ensure the absolute file URL is perfectly formatted for libSQL on Windows
const dbPath = path.resolve(process.cwd(), 'dev.db');
const dbUrl = url.pathToFileURL(dbPath).href;

// In Prisma 7, PrismaLibSql is an adapter factory and requires the configuration object, 
// NOT a pre-initialized libSQL client.
const adapter = new PrismaLibSql({ url: dbUrl });

// Prisma v7 requires only the adapter. Do NOT pass datasourceUrl.
export const prisma = new PrismaClient({ adapter });
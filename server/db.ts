import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import * as schema from "@shared/schema";

neonConfig.webSocketConstructor = ws;

if (!process.env.DATABASE_URL) {
  throw new Error(
    "DATABASE_URL must be set. Did you forget to provision a database?",
  );
}

export const pool = new Pool({ connectionString: process.env.DATABASE_URL });
export const db = drizzle({ client: pool, schema });

// Specialists data based on real data from image
  {
    id: '40e05a27-3438-4639-adb4-8f5b41e0afdc',
    name: 'Christina Perez',
    role: 'Immigration Specialist',
    avatar: 'https://api.dicebear.com/6.x/avataaars/svg?seed=Christina'
  },
  {
    id: '8f7b2e3c-1d5e-4c2a-9b8d-6e5c4a7f9b2e',
    name: 'Dalyia Santos',
    role: 'Immigration Specialist',
    avatar: 'https://api.dicebear.com/6.x/avataaars/svg?seed=Dalyia'
  },
  {
    id: '2d4e6f8a-9c1b-3e5d-7f9a-1c3e5d7f9a2c',
    name: 'Gonzalo Cahuata',
    role: 'Immigration Specialist',
    avatar: 'https://api.dicebear.com/6.x/avataaars/svg?seed=Gonzalo'
  },
  {
    id: '6a8c0e2d-4f7b-1e3c-5d8f-9a2c4e6f8a0d',
    name: 'Michael Areizaga',
    role: 'Immigration Specialist',
    avatar: 'https://api.dicebear.com/6.x/avataaars/svg?seed=Michael'
  },
  {
    id: '1e3c5d7f-9a2c-4e6f-8a0d-2e4f6a8c0e2d',
    name: 'Mateo Merchancano',
    role: 'Immigration Specialist',
    avatar: 'https://api.dicebear.com/6.x/avataaars/svg?seed=Mateo'
  }
import { PrismaClient } from '@prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';

let prisma: PrismaClient;

if (process.env.NODE_ENV === 'production') {
  const adapter = new PrismaMariaDb(process.env.DATABASE_URL!);
  prisma = new PrismaClient({ adapter });
} else {
  const globalWithPrisma = global as typeof globalThis & {
    prisma: PrismaClient | undefined;
  };

  if (!globalWithPrisma.prisma) {
    const adapter = new PrismaMariaDb(process.env.DATABASE_URL!);
    globalWithPrisma.prisma = new PrismaClient({ adapter });
  }

  prisma = globalWithPrisma.prisma;
}

export default prisma;
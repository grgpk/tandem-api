import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from './generated/client';

async function main() {
  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
  });

  try {
    const result = await prisma.tickets.findMany();

    console.log(result);

    await prisma.tickets.create({
      data: {
        status: 'banana',
        body: 'wwdwfwfw',
        subject: 'dfwffwfwfw',
      },
    });
  } catch (error) {
    console.error(error);
  } finally {
    await prisma.$disconnect();
  }
}

main();

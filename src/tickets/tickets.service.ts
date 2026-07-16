import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import type { tickets as Ticket } from '../../prisma/generated/client';

@Injectable()
export class TicketsService {
  constructor(private readonly prismaService: PrismaService) {}

  async getTickets(): Promise<Ticket[]> {
    return this.prismaService.tickets.findMany();
  }
}

import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import type { tickets as Ticket } from '../../prisma/generated/client';
import { CreateTicketDto } from './dto/create-ticket.dto';

@Injectable()
export class TicketsService {
  constructor(private readonly prismaService: PrismaService) {}

  async getTickets(): Promise<Ticket[]> {
    return this.prismaService.tickets.findMany();
  }

  async getTicket(id: string): Promise<Ticket | null> {
    return this.prismaService.tickets.findUnique({
      where: {
        id,
      },
    });
  }

  async create(dto: CreateTicketDto): Promise<Ticket> {
    return this.prismaService.tickets.create({ data: dto });
  }
}

import { Body, Controller, Get, Post } from '@nestjs/common';

import { TicketsService } from './tickets.service';
import type { tickets as Ticket } from '../../prisma/generated/client';
import { CreateTicketDto } from './dto/create-ticket.dto';

@Controller('tickets')
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Get()
  getTickets(): Promise<Ticket[]> {
    return this.ticketsService.getTickets();
  }

  @Post()
  createTicket(@Body() body: CreateTicketDto) {
    return this.ticketsService.create(body);
  }
}

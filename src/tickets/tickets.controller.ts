import { Controller, Get } from '@nestjs/common';

import { TicketsService } from './tickets.service';
import type { tickets as Ticket } from '../../prisma/generated/client';

@Controller('tickets')
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Get()
  getTickets(): Promise<Ticket[]> {
    return this.ticketsService.getTickets();
  }
}

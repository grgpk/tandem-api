import { Controller, Get } from '@nestjs/common';

import { TicketsService } from './tickets.service';
import { Ticket } from './ticket.model';

@Controller('tickets')
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Get()
  getTickets(): Ticket[] {
    return this.ticketsService.getTickets();
  }
}

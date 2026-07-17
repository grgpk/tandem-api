import {
  Body,
  Controller,
  Get,
  NotFoundException,
  Param,
  ParseUUIDPipe,
  Post,
} from '@nestjs/common';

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

  @Get(':id')
  async getTicket(
    @Param('id', new ParseUUIDPipe()) id: string,
  ): Promise<Ticket | null> {
    const ticket = await this.ticketsService.getTicket(id);

    if (ticket) {
      return ticket;
    } else {
      throw new NotFoundException();
    }
  }

  @Post()
  createTicket(@Body() body: CreateTicketDto) {
    return this.ticketsService.create(body);
  }
}

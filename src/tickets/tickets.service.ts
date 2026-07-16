import { Injectable } from '@nestjs/common';
import { Ticket } from './ticket.model';

@Injectable()
export class TicketsService {
  private readonly tickets: Ticket[] = [
    {
      body: 'sdsfnsdnmw',
      createdAt: new Date(),
      id: 'sdiwimw',
      status: 'open',
      subject: 'wdwindiw',
    },
    {
      body: 'sdsfnsdnmw',
      createdAt: new Date(),
      id: 'sdiwimw',
      status: 'open',
      subject: 'wdwindiw',
    },
    {
      body: 'sdsfnsdnmw',
      createdAt: new Date(),
      id: 'sdiwimw',
      status: 'open',
      subject: 'wdwindiw',
    },
  ];

  getTickets() {
    return this.tickets.concat([]);
  }
}

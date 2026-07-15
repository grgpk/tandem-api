export type Ticket = {
  id: string;
  subject: string;
  body: string;
  status: 'open' | 'pending' | 'closed';
  createdAt: Date;
};

export interface OrganizerEvent {
  id: string;
  title: string;
  category: string;
  city: string;
  address: string;
  date: string;
  time: string;
  image: string;
  status: 'published' | 'draft' | 'ended';
  ticketsSold: number;
  totalTickets: number;
  revenue: number;
  descriptionShort: string;
  descriptionFull: string;
}

export interface OrganizerOrder {
  id: string;
  customerName: string;
  customerEmail: string;
  eventTitle: string;
  amount: number;
  status: 'Pago' | 'Pendente' | 'Cancelado' | 'Reembolsado';
  date: string;
}

export interface OrganizerAttendee {
  id: string;
  name: string;
  email: string;
  cpf: string;
  batchName: string;
  status: 'Check-in Realizado' | 'Pendente';
  checkInTime?: string;
}

export interface FinancialMetric {
  availableBalance: number;
  pendingBalance: number;
  totalFees: number;
  recentWithdrawals: {
    id: string;
    date: string;
    amount: number;
    status: 'Concluído' | 'Em Processamento';
    pixKey: string;
  }[];
}

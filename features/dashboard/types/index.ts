export interface DashboardTicket {
  id: string;
  eventTitle: string;
  category: string;
  city: string;
  date: string;
  time: string;
  batch: string;
  status: 'active' | 'used' | 'cancelled';
  image: string;
  qrValue: string;
  price: string;
}

export interface PurchaseTransaction {
  id: string;
  eventTitle: string;
  date: string;
  amount: string;
  paymentMethod: string;
  status: 'Aprovado' | 'Pendente' | 'Estornado';
}

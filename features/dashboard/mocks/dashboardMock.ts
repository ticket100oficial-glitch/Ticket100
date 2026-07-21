import { DashboardTicket, PurchaseTransaction } from '../types';

export const mockTickets: DashboardTicket[] = [
  {
    id: 't1',
    eventTitle: 'Festival Santo Xote 2026 - Falamansa & Mariana Aydar',
    category: 'Shows & Festas',
    city: 'Belo Horizonte, MG • Arena Hall',
    date: 'Sexta, 11 de Setembro',
    time: '19:00',
    batch: '2º Lote - VIP Premium',
    status: 'active',
    image: 'https://picsum.photos/seed/santo_xote/600/400',
    qrValue: 'T100-STX-9281-VIP',
    price: 'R$ 150,00'
  },
  {
    id: 't2',
    eventTitle: 'Led Zeppelin In Concert - Orquestra Sinfônica & Convidados',
    category: 'Shows',
    city: 'São Paulo, SP • Teatro Bradesco',
    date: 'Sábado, 20 de Setembro',
    time: '21:00',
    batch: '1º Lote - Pista Inteira',
    status: 'active',
    image: 'https://picsum.photos/seed/zeppelin/600/400',
    qrValue: 'T100-LZC-3829-PST',
    price: 'R$ 90,00'
  },
  {
    id: 't3',
    eventTitle: 'SaaS Summit Brasil 2026 - O Maior Evento de SaaS',
    category: 'Congressos',
    city: 'Florianópolis, SC • CentroSul',
    date: '14 a 16 de Outubro',
    time: '09:00',
    batch: 'Lote Promocional - Pass',
    status: 'used',
    image: 'https://picsum.photos/seed/marketing/600/400',
    qrValue: 'T100-SSB-1029-PASS',
    price: 'R$ 499,00'
  },
  {
    id: 't4',
    eventTitle: 'Thiago Ventura em: "Novo Show de Stand-up Comedy"',
    category: 'Teatro',
    city: 'Rio de Janeiro, RJ • Vivo Rio',
    date: 'Domingo, 27 de Setembro',
    time: '18:00',
    batch: 'Lote Único - Plateia',
    status: 'cancelled',
    image: 'https://picsum.photos/seed/teatro_standup/600/400',
    qrValue: 'T100-TVC-4810-PLT',
    price: 'R$ 80,00'
  }
];

export const mockTransactions: PurchaseTransaction[] = [
  {
    id: 'TX-9821',
    eventTitle: 'Festival Santo Xote 2026',
    date: '19/07/2026',
    amount: 'R$ 150,00',
    paymentMethod: 'Cartão de Crédito (•••• 4242)',
    status: 'Aprovado'
  },
  {
    id: 'TX-9820',
    eventTitle: 'Led Zeppelin In Concert',
    date: '18/07/2026',
    amount: 'R$ 90,00',
    paymentMethod: 'PIX',
    status: 'Aprovado'
  },
  {
    id: 'TX-9012',
    eventTitle: 'SaaS Summit Brasil 2026',
    date: '10/05/2026',
    amount: 'R$ 499,00',
    paymentMethod: 'Cartão de Crédito (•••• 1029)',
    status: 'Aprovado'
  },
  {
    id: 'TX-8712',
    eventTitle: 'Thiago Ventura Comedy',
    date: '02/03/2026',
    amount: 'R$ 80,00',
    paymentMethod: 'PIX',
    status: 'Estornado'
  },
  {
    id: 'TX-6129',
    eventTitle: 'Circuito Sol e Mar de Corrida de Rua',
    date: '15/02/2026',
    amount: 'R$ 110,00',
    paymentMethod: 'PIX',
    status: 'Aprovado'
  }
];

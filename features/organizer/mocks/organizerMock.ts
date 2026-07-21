import { OrganizerEvent, OrganizerOrder, OrganizerAttendee, FinancialMetric } from '../types';

export const mockOrganizerEvents: OrganizerEvent[] = [
  {
    id: 'evt-001',
    title: 'Festival da Cerveja Artesanal de Blumenau',
    category: 'Gastronomia',
    city: 'Blumenau - SC',
    address: 'Parque Vila Germânica - R. Alberto Stein, 199',
    date: '2026-10-15',
    time: '18:00',
    image: 'https://picsum.photos/seed/beer/800/500',
    status: 'published',
    ticketsSold: 1420,
    totalTickets: 2000,
    revenue: 142000,
    descriptionShort: 'O maior festival de cerveja de Santa Catarina com mais de 50 cervejarias e bandas de rock.',
    descriptionFull: 'O Festival da Cerveja Artesanal de Blumenau reúne os maiores produtores nacionais e internacionais em quatro noites repletas de degustação, palestras sobre harmonização, culinária germânica típica e uma programação musical inigualável no Parque Vila Germânica.'
  },
  {
    id: 'evt-002',
    title: 'Summit de Tecnologia & Negócios Nordeste',
    category: 'Workshops',
    city: 'Recife - PE',
    address: 'Porto Digital - Cais do Apolo, 222',
    date: '2026-11-20',
    time: '09:00',
    image: 'https://picsum.photos/seed/tech/800/500',
    status: 'published',
    ticketsSold: 580,
    totalTickets: 800,
    revenue: 174000,
    descriptionShort: 'O evento definitivo de inovação, inteligência artificial e SaaS do Nordeste.',
    descriptionFull: 'Reunindo fundadores de startups, investidores de venture capital e desenvolvedores líderes de mercado para dois dias inteiros de networking, painéis especializados e workshops práticos focado no ecossistema tech.'
  },
  {
    id: 'evt-003',
    title: 'Sunset Eletrônico - Praia Mole',
    category: 'Festivais',
    city: 'Florianópolis - SC',
    address: 'Beach Club Mole - Rod. Jornalista Manoel de Menezes, 1000',
    date: '2026-12-28',
    time: '15:00',
    image: 'https://picsum.photos/seed/beach/800/500',
    status: 'published',
    ticketsSold: 890,
    totalTickets: 1500,
    revenue: 133500,
    descriptionShort: 'Uma experiência audiovisual pé na areia com DJs nacionais e internacionais durante o pôr do sol.',
    descriptionFull: 'Viva o verão catarinense na sua potência máxima. O Sunset Eletrônico traz grandes atrações musicais e cenografia biodegradável de ponta para a deslumbrante orla da Praia Mole, criando memórias de veraneio eternas.'
  },
  {
    id: 'evt-004',
    title: 'Show Intimista de MPB - Voz e Violão',
    category: 'Shows',
    city: 'São Paulo - SP',
    address: 'Teatro Bradesco - Bourbon Shopping São Paulo',
    date: '2026-08-05',
    time: '21:00',
    image: 'https://picsum.photos/seed/acoustic/800/500',
    status: 'ended',
    ticketsSold: 600,
    totalTickets: 600,
    revenue: 90000,
    descriptionShort: 'Apresentação acústica exclusiva de um dos maiores nomes da MPB clássica brasileira.',
    descriptionFull: 'Um concerto desenhado para os verdadeiros amantes da bossa nova e canções de ouro nacionais. Em formato acústico e confortável, com capacidade limitada e sonorização impecável.'
  },
  {
    id: 'evt-005',
    title: 'Workshop de Design de Interface & UX',
    category: 'Workshops',
    city: 'Curitiba - PR',
    address: 'Co-working Estação - Av. Sete de Setembro, 2775',
    date: '2026-09-12',
    time: '14:00',
    image: 'https://picsum.photos/seed/uiux/800/500',
    status: 'draft',
    ticketsSold: 0,
    totalTickets: 120,
    revenue: 0,
    descriptionShort: 'Domine técnicas avançadas de prototipagem, design de sistemas e testes com usuários reais.',
    descriptionFull: 'Uma imersão presencial intensiva voltada para designers de produto de nível intermediário que buscam aperfeiçoamento em design tokens, interações sofisticadas no Figma e testes quantitativos.'
  }
];

export const mockOrganizerOrders: OrganizerOrder[] = [
  {
    id: 'PED-9801',
    customerName: 'Guilherme Rodrigues',
    customerEmail: 'guilherme.rod@gmail.com',
    eventTitle: 'Festival da Cerveja Artesanal de Blumenau',
    amount: 200,
    status: 'Pago',
    date: '2026-07-20 14:32'
  },
  {
    id: 'PED-9802',
    customerName: 'Luísa Vasconcellos',
    customerEmail: 'luisa.vasc@hotmail.com',
    eventTitle: 'Summit de Tecnologia Nordeste',
    amount: 300,
    status: 'Pago',
    date: '2026-07-20 12:15'
  },
  {
    id: 'PED-9803',
    customerName: 'Felipe Menezes',
    customerEmail: 'felipem@outlook.com',
    eventTitle: 'Sunset Eletrônico - Praia Mole',
    amount: 150,
    status: 'Pendente',
    date: '2026-07-20 11:04'
  },
  {
    id: 'PED-9804',
    customerName: 'Mariana Castilho',
    customerEmail: 'marianac@gmail.com',
    eventTitle: 'Sunset Eletrônico - Praia Mole',
    amount: 300,
    status: 'Pago',
    date: '2026-07-19 22:50'
  },
  {
    id: 'PED-9805',
    customerName: 'Gustavo Antunes',
    customerEmail: 'gustavo.antunes@yahoo.com',
    eventTitle: 'Festival da Cerveja Artesanal de Blumenau',
    amount: 100,
    status: 'Cancelado',
    date: '2026-07-19 18:10'
  },
  {
    id: 'PED-9806',
    customerName: 'Camila Peixoto',
    customerEmail: 'camila.peixoto@gmail.com',
    eventTitle: 'Summit de Tecnologia Nordeste',
    amount: 300,
    status: 'Reembolsado',
    date: '2026-07-18 10:44'
  },
  {
    id: 'PED-9807',
    customerName: 'Rodrigo Barbosa',
    customerEmail: 'rodrigo.b@live.com',
    eventTitle: 'Show Intimista de MPB - Voz e Violão',
    amount: 150,
    status: 'Pago',
    date: '2026-07-18 09:30'
  }
];

export const mockOrganizerAttendees: OrganizerAttendee[] = [
  {
    id: 'ATT-001',
    name: 'Guilherme Rodrigues',
    email: 'guilherme.rod@gmail.com',
    cpf: '123.456.789-00',
    batchName: 'Lote 2 - Pista Promo',
    status: 'Pendente'
  },
  {
    id: 'ATT-002',
    name: 'Luísa Vasconcellos',
    email: 'luisa.vasc@hotmail.com',
    cpf: '234.567.890-11',
    batchName: 'Lote Único - Executivo',
    status: 'Check-in Realizado',
    checkInTime: '2026-07-20 15:40'
  },
  {
    id: 'ATT-003',
    name: 'Mariana Castilho',
    email: 'marianac@gmail.com',
    cpf: '345.678.901-22',
    batchName: 'Lote 1 - VIP Premium',
    status: 'Pendente'
  },
  {
    id: 'ATT-004',
    name: 'Rodrigo Barbosa',
    email: 'rodrigo.b@live.com',
    cpf: '456.789-012-33',
    batchName: 'Lote Especial - Meia Estudante',
    status: 'Check-in Realizado',
    checkInTime: '2026-07-18 20:15'
  },
  {
    id: 'ATT-005',
    name: 'Patrícia Alvarenga',
    email: 'patricia.alv@gmail.com',
    cpf: '567.890.123-44',
    batchName: 'Lote 2 - Pista Promo',
    status: 'Pendente'
  }
];

export const mockFinancialMetric: FinancialMetric = {
  availableBalance: 328400,
  pendingBalance: 211100,
  totalFees: 38750,
  recentWithdrawals: [
    {
      id: 'WTH-8041',
      date: '2026-07-15 11:30',
      amount: 45000,
      status: 'Concluído',
      pixKey: 'CNPJ: 45.123.456/0001-89'
    },
    {
      id: 'WTH-8032',
      date: '2026-07-01 09:15',
      amount: 60000,
      status: 'Concluído',
      pixKey: 'CNPJ: 45.123.456/0001-89'
    },
    {
      id: 'WTH-8010',
      date: '2026-06-15 15:00',
      amount: 25000,
      status: 'Concluído',
      pixKey: 'CNPJ: 45.123.456/0001-89'
    },
    {
      id: 'WTH-8001',
      date: '2026-07-19 16:45',
      amount: 15000,
      status: 'Em Processamento',
      pixKey: 'E-mail: financeiro@ticket100.com.br'
    }
  ]
};

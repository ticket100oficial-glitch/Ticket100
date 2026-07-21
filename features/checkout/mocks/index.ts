import { CheckoutEvent, CheckoutLot, PaymentMethodOption } from '../types';

export const mockCheckoutEvent: CheckoutEvent = {
  id: 'd1',
  title: 'Festival Santo Xote 2026 - Falamansa & Mariana Aydar',
  category: 'Shows & Festas',
  city: 'Belo Horizonte, MG',
  location: 'Arena Hall',
  date: 'Sexta, 11 de Setembro',
  hour: '19:00',
  image: 'https://picsum.photos/seed/santo_xote/600/400',
};

export const mockCheckoutLots: CheckoutLot[] = [
  {
    id: 'lot1',
    name: '1º Lote - Pista',
    description: 'Acesso à área de pista comum, praça de alimentação e banheiros.',
    price: 150.00,
    availableQty: 12,
  },
  {
    id: 'lot2',
    name: '2º Lote - Pista Premium',
    description: 'Acesso à frente do palco, bares exclusivos, banheiros climatizados.',
    price: 250.00,
    availableQty: 5,
  },
  {
    id: 'lot3',
    name: '3º Lote - Camarote Open Bar',
    description: 'Área elevada, open bar premium (cerveja, gin, vodka, água e refrigerante), banheiros privativos e buffet de petiscos.',
    price: 450.00,
    availableQty: 2,
  },
];

export const mockPaymentMethods: PaymentMethodOption[] = [
  {
    id: 'pix',
    title: 'PIX',
    description: 'Aprovação instantânea, código QR gerado imediatamente.',
    iconName: 'QrCode',
  },
  {
    id: 'credit_card',
    title: 'Cartão de Crédito',
    description: 'Pague em até 12x (taxas aplicáveis).',
    iconName: 'CreditCard',
  },
  {
    id: 'debit_card',
    title: 'Cartão de Débito',
    description: 'Débito em conta corrente (aprovação rápida).',
    iconName: 'Wallet',
  },
];

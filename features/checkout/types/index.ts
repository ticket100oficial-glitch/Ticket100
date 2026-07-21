export interface CheckoutEvent {
  id: string;
  title: string;
  category: string;
  city: string;
  location: string;
  date: string;
  hour: string;
  image: string;
}

export interface CheckoutLot {
  id: string;
  name: string;
  description: string;
  price: number;
  availableQty: number;
}

export interface BuyerFormData {
  name: string;
  email: string;
  phone: string;
  cpf: string;
}

export type PaymentMethodType = 'pix' | 'credit_card' | 'debit_card';

export interface PaymentMethodOption {
  id: PaymentMethodType;
  title: string;
  description: string;
  iconName: string;
}

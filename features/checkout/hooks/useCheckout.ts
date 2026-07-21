'use client';

import { useState } from 'react';
import { BuyerFormData, PaymentMethodType } from '../types';
import { mockCheckoutLots } from '../mocks';

export function useCheckout() {
  const [selectedLotId, setSelectedLotId] = useState<string>(mockCheckoutLots[0].id);
  const [quantity, setQuantity] = useState<number>(1);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>('pix');
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [buyerData, setBuyerData] = useState<BuyerFormData>({
    name: '',
    email: '',
    phone: '',
    cpf: '',
  });
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [orderCompleted, setOrderCompleted] = useState<boolean>(false);

  const selectedLot = mockCheckoutLots.find((lot) => lot.id === selectedLotId) || mockCheckoutLots[0];

  const handleSelectLot = (id: string) => {
    setSelectedLotId(id);
    // Reset quantity if it exceeds new lot's available quantity
    const targetLot = mockCheckoutLots.find((lot) => lot.id === id);
    if (targetLot && quantity > targetLot.availableQty) {
      setQuantity(targetLot.availableQty);
    }
  };

  const handleUpdateQuantity = (qty: number) => {
    if (qty >= 1 && qty <= selectedLot.availableQty) {
      setQuantity(qty);
    }
  };

  const handleApplyPromoCode = (code: string): boolean => {
    const formattedCode = code.toUpperCase().trim();
    if (formattedCode === 'TICKET100') {
      setDiscountPercent(20);
      return true;
    }
    if (formattedCode === 'DESCONTO10') {
      setDiscountPercent(10);
      return true;
    }
    return false;
  };

  const handleUpdateBuyerData = (data: BuyerFormData) => {
    setBuyerData(data);
  };

  const executeCheckout = async () => {
    setIsSubmitting(true);
    // Simulate API delay for premium feels
    await new Promise((resolve) => setTimeout(resolve, 1800));
    setIsSubmitting(false);
    setOrderCompleted(true);
  };

  const resetCheckout = () => {
    setSelectedLotId(mockCheckoutLots[0].id);
    setQuantity(1);
    setPaymentMethod('pix');
    setDiscountPercent(0);
    setBuyerData({ name: '', email: '', phone: '', cpf: '' });
    setOrderCompleted(false);
  };

  return {
    selectedLotId,
    quantity,
    paymentMethod,
    discountPercent,
    buyerData,
    isSubmitting,
    orderCompleted,
    selectedLot,
    handleSelectLot,
    handleUpdateQuantity,
    setPaymentMethod,
    handleApplyPromoCode,
    handleUpdateBuyerData,
    executeCheckout,
    resetCheckout,
  };
}

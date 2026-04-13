import { useState } from "react";
import { CryptoPaymentForm } from "./CryptoPaymentForm";
import { FiatPaymentForm } from "./FiatPaymentForm";
import { PaymentHistory } from "./PaymentHistory";
import { PAYMENT_TYPE } from "./constants";

export const PaymentStage = () => {
  const [paymentType, setPaymentType] = useState(null);

  const createNavigateToPaymentType = (type) => () => {
    if (!(type in PAYMENT_TYPE) && type !== null) {
      throw new Error("undefined payment method");
    }

    setPaymentType(type);
  };

  if (!paymentType) {
    return <PaymentHistory createOnProceed={createNavigateToPaymentType} />;
  }
  if (paymentType === PAYMENT_TYPE.CRYPTO) {
    return <CryptoPaymentForm onBack={createNavigateToPaymentType(null)} />;
  }

  return (
    <FiatPaymentForm
      onBack={createNavigateToPaymentType(null)}
      paymentType={paymentType}
    />
  );
};

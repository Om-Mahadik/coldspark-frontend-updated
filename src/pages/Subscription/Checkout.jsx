// src/pages/Subscription/CheckoutPage.jsx
import React, { useState } from "react";
import ProductSummary from "../../components/Subscription/ProductSummary";
import PaymentSection from "../../components/Subscription/PaymentSection";
import "./Checkout.css";

const Checkout = () => {
  // We'll keep the amount state here and pass to PaymentSection
  const [amount, setAmount] = useState(2997); // base price
  const [discount, setDiscount] = useState(0); // coupon discount

  return (
    <div className="checkout-container">
      <div className="checkout-left">
        <ProductSummary
          amount={amount}
          discount={discount}
          setDiscount={setDiscount}
          setAmount={setAmount}
        />
      </div>
      <div className="checkout-right">
        <PaymentSection
          amount={amount - discount}
        />
      </div>
    </div>
  );
};

export default Checkout;

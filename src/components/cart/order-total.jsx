import React from "react";
import { useCartStore } from "../../store/cart.store";

export const OrderTotal = () => {
  const {cart} = useCartStore();
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0)
  return (
    <div className="flex justify-between items-center my-6">
      <p className="text-sm">Order total</p>
      <p className="text-2xl font-bold">${total.toFixed(2)}</p>
    </div>
  );
};

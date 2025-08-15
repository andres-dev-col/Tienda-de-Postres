import React from "react";
import { CartItem } from "./cart-item";
import { OrderTotal } from "./order-total";
import { ButtonOrder } from "./button-order";
import { useCartStore } from '../../store/cart.store'

export const CartContainer = () => {
  const {toggleIsClose, cart}  = useCartStore();

  return (
    <div className="bg-rose-50 p-6 rounded-xl">
      <h2 className="text-red font-bold text-2xl my-6 md:my-2">Your cart({cart.length})</h2>
      {
        cart.map((item) => (
          <CartItem key={item.name} {...item} />
        ))
      }
      <OrderTotal />
      <div className="bg-rose-100 flex justify-center gap-1 p-4 mb-5">
        <img src="/assets/images/icon-carbon-neutral.svg" alt="Carbon Neutral" />
        <p className="text-sm">This is a <span className="font-bold">carbon-neutral</span> delivery</p>
      </div>
      <ButtonOrder onClick={toggleIsClose} text="Confirm Order" />
    </div>
  );
};

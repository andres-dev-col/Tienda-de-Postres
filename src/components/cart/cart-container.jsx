import React from "react";
import { CartItem } from "./cart-item";

export const CartContainer = () => {
  return (
    <div className="bg-rose-50 p-6 rounded-xl">
      <h2 className="text-red font-bold text-2xl mb-6">Your cart(7)</h2>
      <CartItem />
      <CartItem />
      <CartItem />
      <div className="flex justify-between items-center my-6">
        <p className="text-sm">Order total</p>
        <p className="text-2xl font-bold">$250.00</p>
      </div>
      <div className="bg-rose-100 flex justify-center gap-1 p-4 mb-5">
        <img src="/assets/images/icon-carbon-neutral.svg" alt="Carbon Neutral" />
        <p className="text-sm">This is a <span className="font-bold">carbon-neutral</span> delivery</p>
      </div>
      <button className="bg-red text-rose-50 py-3 px-4 rounded-full w-full cursor-pointer hover:bg-red/90 transition-colors duration-200">Confirm Order</button>
    </div>
  );
};

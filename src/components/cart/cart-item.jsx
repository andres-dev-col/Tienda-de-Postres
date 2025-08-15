import React from "react";
import { useCartStore } from "../../store/cart.store";

export const CartItem = ({ name, price, quantity }) => {
  const { removeItemFromCart } = useCartStore();
  return (
    <div className="border-1 border-transparent border-b-rose-300 py-4 text-sm">
      <div className="flex justify-between">
        <div>
          <h3 className="mb-1">{name}</h3>
          <div className="flex gap-2">
            <p className="text-red font-semibold">{quantity}x</p>
            <p className="text-rose-500">@ ${price.toFixed(2)}</p>
            <p className="text-rose-500 font-semibold">
              ${(price * quantity).toFixed(2)}
            </p>
          </div>
        </div>
        <img
          onClick={() => removeItemFromCart(name)}
          className="size-[18px] border border-rose-300 rounded-full p-0.6 cursor-pointer p-0.5"
          src="/assets/images/icon-remove-item.svg"
          alt="Remove Item"
        />
      </div>
    </div>
  );
};

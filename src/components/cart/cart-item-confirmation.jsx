import React from "react";

export const CartItemConfirmation = ({ name, price, quantity }) => {
  return (
    <div className="border-1 border-transparent border-b-rose-300 py-4 text-sm">
      <div className="flex justify-between">
        <div className="flex gap-4">
          <img className="size-12" src="./assets/images/image-waffle-thumbnail.jpg" alt="" />
          <div>
            <h3 className="mb-1 font-bold">{name}</h3>
            <div className="flex gap-3">
              <p className="text-red font-semibold">{quantity}x</p>
              <p className="text-rose-500">@ ${price.toFixed(2)}</p>
            </div>
          </div>
        </div>
        <p className="text-rose-900 font-bold">${(price * quantity).toFixed(2)}</p>
      </div>
    </div>
  );
};

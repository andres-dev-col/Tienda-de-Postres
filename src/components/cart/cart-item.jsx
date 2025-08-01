import React from "react";

export const CartItem = () => {
  return (
    <div className="border-1 border-transparent border-b-rose-300 py-4 text-sm">
      <div className="flex justify-between">
        <div>
          <h3 className="mb-1">Waffle with Berries</h3>
          <div className="flex gap-2">
            <p className="text-red font-semibold">1x</p>
            <p className="text-rose-500">@ $25.00</p>
            <p className="text-rose-500 font-semibold">$13.00</p>
          </div>
        </div>
        <img className="size-[18px] border border-rose-300 rounded-full p-0.6 cursor-pointer p-0.5" src="/assets/images/icon-remove-item.svg" alt="Remove Item" />
      </div>
    </div>
  );
};
